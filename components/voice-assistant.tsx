"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { Mic, MicOff, Volume2, X, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Extend Window interface for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function VoiceAssistant() {
  const router = useRouter()
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [message, setMessage] = useState("")
  const [showTooltip, setShowTooltip] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const recognitionRef = useRef<any>(null)
  const synthesisRef = useRef<SpeechSynthesis | null>(null)

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = "en-US"

      recognitionRef.current.onresult = (event: any) => {
        const command = event.results[0][0].transcript.toLowerCase()
        setTranscript(command)
        handleCommand(command)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error)
        setError("Sorry, I couldn't hear you. Please try again.")
        setIsListening(false)
      }
    } else {
      setError("Speech recognition is not supported in this browser.")
    }

    synthesisRef.current = window.speechSynthesis

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const speak = useCallback((text: string) => {
    if (synthesisRef.current) {
      // Cancel any ongoing speech
      synthesisRef.current.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      synthesisRef.current.speak(utterance)
    }
  }, [])

  const handleCommand = useCallback((command: string) => {
    console.log("Recognized command:", command)

    if (command.includes("upi") || command.includes("payment") || command.includes("money") || command.includes("pay") || command.includes("bank")) {
      setMessage("Opening UPI and Payments tutorial.")
      speak("Opening U P I and Payments tutorial.")
      router.push("/#guides")
    } else if (command.includes("whatsapp") || command.includes("chat") || command.includes("message")) {
      setMessage("Opening WhatsApp guide.")
      speak("Opening WhatsApp guide.")
      router.push("/whatsapp-basics")
    } else if (command.includes("scam") || command.includes("fraud") || command.includes("safety") || command.includes("safe") || command.includes("security")) {
      setMessage("Opening scam awareness section.")
      speak("Opening scam awareness and safety section.")
      router.push("/#scams")
    } else if (command.includes("video") || command.includes("tutorial") || command.includes("watch") || command.includes("lesson")) {
      setMessage("Opening video tutorials.")
      speak("Opening video tutorials.")
      router.push("/#videos")
    } else if (command.includes("home") || command.includes("start") || command.includes("main")) {
      setMessage("Going to home.")
      speak("Going to home page.")
      router.push("/#home")
    } else if (command.includes("family") || command.includes("connect") || command.includes("help") || command.includes("children")) {
      setMessage("Opening family help connect.")
      speak("Opening family help connect.")
      router.push("/#family")
    } else {
      setMessage("Sorry, I didn't understand. Please try again.")
      speak("Sorry, I didn't understand. Please try again.")
    }

    // Clear transcript after a delay
    setTimeout(() => {
      setTranscript("")
      setMessage("")
    }, 3000)
  }, [router, speak])

  const toggleListening = () => {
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

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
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
            <ul className="space-y-2 text-base font-medium text-foreground/80">
              <li>• "Open UPI tutorial"</li>
              <li>• "Show WhatsApp guide"</li>
              <li>• "Open scam awareness"</li>
            </ul>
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
