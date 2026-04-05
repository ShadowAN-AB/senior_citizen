"use client"

import { RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { SCAM_QUIZ_QUESTIONS } from "@/components/scam-awareness/data/quiz-questions"
import { useScamQuiz } from "@/components/scam-awareness/hooks/use-scam-quiz"
import { cn } from "@/lib/utils"

export function SafetyQuizCard() {
  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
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
  } = useScamQuiz(SCAM_QUIZ_QUESTIONS)

  if (!currentQuestion) {
    return null
  }

  const isCorrect = isAnswered && selectedOption?.isCorrect
  const progressValue = Math.round(((currentIndex + 1) / totalQuestions) * 100)

  return (
    <Card className="border-2 border-primary/20 bg-card shadow-sm">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Badge className="bg-primary text-primary-foreground">Safety Quiz</Badge>
          <span className="text-sm font-semibold text-muted-foreground">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>
        <Progress value={progressValue} />
        <CardTitle className="text-xl leading-snug text-foreground lg:text-2xl">{currentQuestion.question}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id
            const showCorrect = isAnswered && option.isCorrect
            const showWrongSelection = isAnswered && isSelected && !option.isCorrect

            return (
              <button
                key={option.id}
                type="button"
                disabled={isAnswered}
                onClick={() => setSelectedOptionId(option.id)}
                className={cn(
                  "w-full rounded-xl border-2 p-4 text-left text-base transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/50",
                  showCorrect && "border-success bg-success/10",
                  showWrongSelection && "border-destructive bg-destructive/10",
                  isAnswered && !isSelected && !showCorrect && "opacity-80",
                )}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div
            className={cn(
              "rounded-xl border p-4",
              isCorrect ? "border-success bg-success/10" : "border-warning bg-warning/20",
            )}
          >
            <p className="font-semibold text-foreground">{isCorrect ? "Correct" : "Not quite"}</p>
            <p className="mt-1 text-sm text-muted-foreground">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {!isAnswered ? (
            <Button onClick={submitAnswer} disabled={!canSubmit}>
              Check Answer
            </Button>
          ) : isLastQuestion ? (
            <>
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                Final Score: {score} / {totalQuestions}
              </Badge>
              <Button variant="outline" onClick={restartQuiz} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Restart Quiz
              </Button>
            </>
          ) : (
            <Button onClick={goNext}>Next Question</Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
