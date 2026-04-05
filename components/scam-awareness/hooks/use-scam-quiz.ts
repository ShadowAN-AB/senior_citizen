import { useMemo, useState } from "react"
import type { ScamQuizQuestion } from "@/components/scam-awareness/types"

export function useScamQuiz(questions: ScamQuizQuestion[]) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)

  const currentQuestion = questions[currentIndex]

  const selectedOption = useMemo(
    () => currentQuestion?.options.find((option) => option.id === selectedOptionId),
    [currentQuestion, selectedOptionId],
  )

  const isLastQuestion = currentIndex === questions.length - 1
  const canSubmit = Boolean(selectedOptionId) && !isAnswered

  const submitAnswer = () => {
    if (!selectedOption || isAnswered) {
      return
    }

    if (selectedOption.isCorrect) {
      setScore((prev) => prev + 1)
    }

    setIsAnswered(true)
  }

  const goNext = () => {
    if (!isAnswered || isLastQuestion) {
      return
    }

    setCurrentIndex((prev) => prev + 1)
    setSelectedOptionId(null)
    setIsAnswered(false)
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setSelectedOptionId(null)
    setIsAnswered(false)
    setScore(0)
  }

  return {
    currentQuestion,
    currentIndex,
    totalQuestions: questions.length,
    selectedOptionId,
    setSelectedOptionId,
    selectedOption,
    isAnswered,
    isLastQuestion,
    canSubmit,
    score,
    submitAnswer,
    goNext,
    restartQuiz,
  }
}
