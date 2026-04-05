"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { Mic, MicOff, Volume2, X, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  CONTINUE_PATTERNS,
  MESSAGE_CLEAR_DELAY_MS,
  MIC_TOGGLE_DEBOUNCE_MS,
  NAV_COMMANDS,
  READ_PATTERNS,
  REPEAT_PATTERNS,
  STOP_PATTERNS,
} from "@/components/voice-assistant/data/constants"
import type {
  SpeechRecognitionLike,
  SpeechRecognitionResultEventLike,
  VoiceLang,
} from "@/components/voice-assistant/types"
import { collectPageSummaryChunks } from "@/components/voice-assistant/utils/page-summary"
import { containsHindi, hasAnyPhrase, normalizeCommand } from "@/components/voice-assistant/utils/text"
import { cn } from "@/lib/utils"

// Extend Window interface for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionLike
    webkitSpeechRecognition: new () => SpeechRecognitionLike
  }
}

export function VoiceAssistant() {
  const router = useRouter()
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [message, setMessage] = useState("")
  const [showTooltip, setShowTooltip] = useState(true)
  const [showAllCommands, setShowAllCommands] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedLang, setSelectedLang] = useState<VoiceLang>("hi-IN")
  
  const [readChunks, setReadChunks] = useState<string[]>([])
  const [readIndex, setReadIndex] = useState(0)

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const handleCommandRef = useRef<(command: string) => void>(() => {})
  const synthesisRef = useRef<SpeechSynthesis | null>(null)
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastToggleRef = useRef(0)

  const setFeedback = useCallback((nextMessage: string, nextError: string | null = null) => {
    setMessage(nextMessage)
    setError(nextError)
    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current)
    }
    clearTimerRef.current = setTimeout(() => {
      setTranscript("")
      setMessage("")
      setError(null)
    }, MESSAGE_CLEAR_DELAY_MS)
  }, [])

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = selectedLang

      recognitionRef.current.onresult = (event: SpeechRecognitionResultEventLike) => {
        const command = normalizeCommand(event.results[0][0].transcript)
        setTranscript(command)
        handleCommandRef.current(command)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event: { error: string }) => {
        console.error("Speech recognition error", event.error)
        setFeedback("", "Sorry, I couldn't hear you. Please try again.")
        setIsListening(false)
      }
    } else {
      setFeedback("", "Speech recognition is not supported in this browser.")
    }

    synthesisRef.current = window.speechSynthesis

    return () => {
      if (clearTimerRef.current) {
        clearTimeout(clearTimerRef.current)
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel()
      }
    }
  }, [selectedLang, setFeedback])

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("voice-assistant-lang")
      if (stored === "hi-IN" || stored === "en-IN") {
        setSelectedLang(stored)
      }

      const enabledStored = window.localStorage.getItem("voice-assistant-enabled")
      if (enabledStored === "true") {
        setIsVoiceEnabled(true)
      }
    } catch (err) {
      console.warn("Could not read language preference", err)
    }
  }, [])

  useEffect(() => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.lang = selectedLang
    }
    try {
      window.localStorage.setItem("voice-assistant-lang", selectedLang)
    } catch (err) {
      console.warn("Could not persist language preference", err)
    }
  }, [isListening, selectedLang])

  useEffect(() => {
    try {
      window.localStorage.setItem("voice-assistant-enabled", String(isVoiceEnabled))
    } catch (err) {
      console.warn("Could not persist voice assistant preference", err)
    }
  }, [isVoiceEnabled])

  const speak = useCallback((text: string) => {
    if (synthesisRef.current) {
      // Cancel any ongoing speech
      synthesisRef.current.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = containsHindi(text) ? "hi-IN" : "en-IN"
      utterance.rate = 0.95
      synthesisRef.current.speak(utterance)
    }
  }, [])

  const handleReadStart = useCallback(() => {
    const chunks = collectPageSummaryChunks()
    setReadChunks(chunks)
    setReadIndex(0)
    setFeedback("Reading page summary.")
    speak(chunks[0])
  }, [setFeedback, speak])

  const handleReadContinue = useCallback(() => {
    if (readChunks.length === 0) {
      setFeedback("Nothing to continue. Say 'read this page' first.")
      speak("Nothing to continue. Please say read this page first.")
      return
    }

    const nextIndex = readIndex + 1
    if (nextIndex >= readChunks.length) {
      setFeedback("You reached the end of this page summary.")
      speak("You reached the end of this page summary.")
      return
    }

    setReadIndex(nextIndex)
    setFeedback(`Reading part ${nextIndex + 1} of ${readChunks.length}.`)
    speak(readChunks[nextIndex])
  }, [readChunks, readIndex, setFeedback, speak])

  const handleReadRepeat = useCallback(() => {
    if (readChunks.length === 0) {
      setFeedback("Nothing to repeat yet. Say 'read this page' first.")
      speak("Nothing to repeat yet. Please say read this page first.")
      return
    }

    setFeedback("Repeating the last part.")
    speak(readChunks[readIndex])
  }, [readChunks, readIndex, setFeedback, speak])

  const handleReadStop = useCallback(() => {
    synthesisRef.current?.cancel()
    setFeedback("Stopped reading.")
    speak("Reading stopped.")
  }, [setFeedback, speak])

  const handleCommand = useCallback((command: string) => {
    console.log("Recognized command:", command)

    if (hasAnyPhrase(command, STOP_PATTERNS)) {
      handleReadStop()
      return
    }

    const matchedNav = NAV_COMMANDS.find((item) => hasAnyPhrase(command, item.phrases))
    if (matchedNav) {
      setFeedback(matchedNav.message)
      speak(matchedNav.spoken)
      router.push(matchedNav.route)
      return
    }

    if (command.includes("video") || command.includes("वीडियो")) {
      const messageForUser = "Please say open videos or open video calling. वीडियो या वीडियो कॉलिंग बोलें।"
      setFeedback(messageForUser)
      speak(messageForUser)
      return
    }

    if (hasAnyPhrase(command, READ_PATTERNS)) {
      handleReadStart()
      return
    }

    if (hasAnyPhrase(command, CONTINUE_PATTERNS)) {
      handleReadContinue()
      return
    }

    if (hasAnyPhrase(command, REPEAT_PATTERNS)) {
      handleReadRepeat()
      return
    }

    const fallbackMessage = containsHindi(command)
      ? "समझ नहीं आया। बोलें: वीडियो खोलो, फॉर्म खोलो, या यह पढ़ो।"
      : "I did not understand. Try saying open videos, open online forms, or read this page."
    setFeedback(fallbackMessage)
    speak(fallbackMessage)
  }, [handleReadContinue, handleReadRepeat, handleReadStart, handleReadStop, router, setFeedback, speak])

  useEffect(() => {
    handleCommandRef.current = handleCommand
  }, [handleCommand])

  const toggleListening = () => {
    const now = Date.now()
    if (now - lastToggleRef.current < MIC_TOGGLE_DEBOUNCE_MS) {
      return
    }
    lastToggleRef.current = now

    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      setError(null)
      setTranscript("")
      setMessage("")
      try {
        recognitionRef.current?.start()
        setIsListening(true)
      } catch (err) {
        console.error("Failed to start recognition", err)
      }
    }
  }

  const disableVoiceAssistant = useCallback(() => {
    recognitionRef.current?.stop()
    synthesisRef.current?.cancel()
    setIsListening(false)
    setShowAllCommands(false)
    setTranscript("")
    setMessage("")
    setError(null)
    setIsVoiceEnabled(false)
  }, [])

  if (!isVoiceEnabled) {
    return (
      <div className="fixed bottom-6 right-6 z-[100]">
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full border-2 bg-card px-5 text-sm font-semibold shadow-lg"
          onClick={() => {
            setIsVoiceEnabled(true)
            setShowTooltip(true)
          }}
        >
          <Mic className="mr-2 h-4 w-4" />
          Enable Voice
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
      {showAllCommands && (
        <Card className="w-80 border-2 border-primary bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-base font-bold text-primary">All Voice Commands</h4>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setShowAllCommands(false)}
                aria-label="Close commands panel"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3 text-sm text-foreground/90">
              <div>
                <p className="font-semibold">Navigation</p>
                <p>Home: "Home kholo" / "होम खोलो"</p>
                <p>Learn: "Open learn" / "गाइड खोलो"</p>
                <p>Videos: "Open videos" / "वीडियो खोलो"</p>
                <p>Stay Safe: "Stay safe kholo" / "स्टे सेफ खोलो"</p>
                <p>Get Help: "Open help" / "मदद खोलो"</p>
                <p>WhatsApp: "Open WhatsApp" / "व्हाट्सऐप खोलो"</p>
                <p>UPI: "Open UPI" / "यूपीआई खोलो"</p>
                <p>Forms: "Open forms" / "फॉर्म खोलो"</p>
                <p>Video Calling: "Open video calling" / "वीडियो कॉल खोलो"</p>
              </div>
              <div>
                <p className="font-semibold">Reading</p>
                <p>"Read this page" / "यह पढ़ो"</p>
                <p>"Continue reading" / "आगे पढ़ो"</p>
                <p>"Repeat" / "फिर से पढ़ो"</p>
                <p>"Stop reading" / "पढ़ना बंद"</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowAllCommands(false)}
              >
                Hide Panel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Button
        size="sm"
        variant="outline"
        className="h-9 border-2 bg-card"
        onClick={disableVoiceAssistant}
      >
        Disable Voice
      </Button>

      {/* Helper Tooltip */}
      {showTooltip && !isListening && (
        <Card className="mb-2 w-64 border-2 border-primary bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 font-bold text-primary">
                <Info className="h-5 w-5" />
                <span>Try saying:</span>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6 -mr-2 -mt-2"
                onClick={() => setShowTooltip(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="mb-3 flex items-center gap-2">
              <Button
                variant={selectedLang === "hi-IN" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLang("hi-IN")}
                className="h-8 px-3"
              >
                Hindi
              </Button>
              <Button
                variant={selectedLang === "en-IN" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLang("en-IN")}
                className="h-8 px-3"
              >
                English
              </Button>
            </div>
            <ul className="space-y-2 text-base font-medium text-foreground/80">
              <li>• "Open videos" / "वीडियो खोलो"</li>
              <li>• "Open online forms" / "फॉर्म खोलो"</li>
              <li>• "Read this page" / "यह पढ़ो"</li>
            </ul>
            <div className="mt-3 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowAllCommands(true)}
              >
                All Commands
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Listening Indicator / Transcript Display */}
      {(isListening || transcript || message || error) && (
        <div className="mb-2 flex flex-col items-end gap-2 max-w-xs sm:max-w-sm">
          {isListening && (
            <Badge className="bg-primary px-4 py-2 text-lg font-bold animate-pulse shadow-lg">
              <Volume2 className="mr-2 h-5 w-5" />
              Listening...
            </Badge>
          )}
          
          {transcript && (
            <Card className="border-2 border-primary bg-card/90 backdrop-blur-sm shadow-xl">
              <CardContent className="p-3">
                <p className="text-lg font-bold text-primary">
                  You said: <span className="text-foreground italic">"{transcript}"</span>
                </p>
              </CardContent>
            </Card>
          )}

          {(message || error) && (
            <Card className={cn(
              "border-2 shadow-xl",
              error ? "border-destructive bg-destructive/10" : "border-success bg-success/10"
            )}>
              <CardContent className="p-3">
                <p className={cn(
                  "text-lg font-bold",
                  error ? "text-destructive" : "text-success"
                )}>
                  {message || error}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Main Microphone Button */}
      <div className="relative">
        {isListening && (
          <div className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary opacity-25" />
        )}
        <Button
          size="lg"
          className={cn(
            "h-20 w-20 rounded-full shadow-2xl transition-all duration-300",
            isListening 
              ? "bg-destructive hover:bg-destructive/90 scale-110" 
              : "bg-primary hover:bg-primary/90"
          )}
          onClick={toggleListening}
        >
          {isListening ? (
            <MicOff className="h-10 w-10 text-destructive-foreground" />
          ) : (
            <Mic className="h-10 w-10 text-primary-foreground" />
          )}
        </Button>
      </div>
    </div>
  )
}
