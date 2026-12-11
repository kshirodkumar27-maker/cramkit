'use client'

import { useState } from 'react'
import { ArrowRight, Check, Layers, RotateCcw, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { StudyPack } from '@/lib/study-schema'
import { cn } from '@/lib/utils'

type Question = StudyPack['quiz'][number]

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export function Quiz({
  questions,
  onReviewCards,
}: {
  questions: Question[]
  onReviewCards: () => void
}) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [finished, setFinished] = useState(false)

  const q = questions[index]
  const selected = answers[index]
  const answered = selected !== null
  const score = answers.filter((a, i) => a === questions[i].correctIndex).length

  function choose(optionIndex: number) {
    if (answered) return
    setAnswers((prev) => prev.map((a, i) => (i === index ? optionIndex : a)))
  }

  function next() {
    if (index === questions.length - 1) setFinished(true)
    else setIndex(index + 1)
  }

  function restart() {
    setAnswers(questions.map(() => null))
    setIndex(0)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    const message =
      pct === 100 ? 'Perfect score. You’re ready.' : pct >= 60 ? 'Solid work — review the misses.' : 'Keep going — flip through the cards again.'
    return (
      <section className="glass mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-2xl p-6 animate-in fade-in zoom-in-95 duration-500 md:p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Your score</p>
          <p className="text-6xl font-semibold tracking-tighter text-brand-gradient">
            {score}/{questions.length}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">{message}</p>
        </div>
        <ol className="flex flex-col gap-3">
          {questions.map((question, i) => {
            const correct = answers[i] === question.correctIndex
            return (
              <li key={question.question} className="flex gap-3 rounded-xl border border-glass-border bg-background/40 p-4 text-sm leading-relaxed">
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-full',
                    correct ? 'bg-primary text-primary-foreground' : 'bg-destructive text-primary-foreground',
                  )}
                >
                  {correct ? <Check className="size-3.5" aria-hidden="true" /> : <X className="size-3.5" aria-hidden="true" />}
                  <span className="sr-only">{correct ? 'Correct' : 'Incorrect'}</span>
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-medium">{question.question}</p>
                  <p className="text-muted-foreground">
                    Answer: <span className="font-medium text-foreground">{question.options[question.correctIndex]}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button size="lg" onClick={restart}>
            <RotateCcw data-icon="inline-start" />
            Retake quiz
          </Button>
          <Button size="lg" variant="outline" onClick={onReviewCards}>
            <Layers data-icon="inline-start" />
            Review flip-cards
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section aria-label="Quiz" className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between font-mono text-sm text-muted-foreground">
          <span>
            Question <span className="font-semibold text-foreground">{index + 1}</span> of {questions.length}
          </span>
          <span>{score} correct</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={index + (answered ? 1 : 0)}
        >
          <div
            className="h-full rounded-full bg-brand-gradient transition-[width] duration-500 ease-out"
            style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div key={index} className="glass flex flex-col gap-5 rounded-2xl p-5 animate-in fade-in slide-in-from-right-2 duration-300 md:p-7">
        <h2 className="text-lg font-semibold leading-snug tracking-tight text-balance md:text-xl">{q.question}</h2>

        <div role="radiogroup" aria-label="Answer options" className="flex flex-col gap-2.5">
          {q.options.map((option, i) => {
            const isCorrect = i === q.correctIndex
            const isSelected = i === selected
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-disabled={answered}
                onClick={() => choose(i)}
                className={cn(
                  'flex min-h-12 w-full items-center gap-3 rounded-xl border border-glass-border bg-background/40 px-4 py-3 text-left text-sm leading-relaxed transition-all duration-200 md:text-base',
                  !answered && 'hover:translate-x-0.5 hover:border-primary/50 hover:bg-accent/50 focus-visible:border-primary focus-visible:outline-none',
                  answered && isCorrect && 'border-primary bg-primary/10',
                  answered && isSelected && !isCorrect && 'border-destructive bg-destructive/10',
                  answered && !isCorrect && !isSelected && 'opacity-60',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-lg border border-border font-mono text-xs font-semibold',
                    answered && isCorrect && 'border-primary bg-primary text-primary-foreground',
                    answered && isSelected && !isCorrect && 'border-destructive bg-destructive text-primary-foreground',
                  )}
                >
                  {answered && isCorrect ? <Check className="size-4" /> : answered && isSelected ? <X className="size-4" /> : LETTERS[i]}
                </span>
                <span className="flex-1">{option}</span>
              </button>
            )
          })}
        </div>

        {answered && (
          <div
            role="status"
            className={cn(
              'flex flex-col gap-1 rounded-xl border p-4 text-sm leading-relaxed animate-in fade-in slide-in-from-bottom-1 duration-300',
              selected === q.correctIndex ? 'border-primary/30 bg-accent/60' : 'border-destructive/30 bg-destructive/10',
            )}
          >
            <p className={cn('font-semibold', selected === q.correctIndex ? 'text-primary' : 'text-destructive')}>
              {selected === q.correctIndex ? 'Correct!' : `Not quite — the answer is ${LETTERS[q.correctIndex]}.`}
            </p>
            <p>{q.explanation}</p>
          </div>
        )}
      </div>

      <Button
        size="lg"
        onClick={next}
        disabled={!answered}
        className="h-11 self-stretch rounded-xl bg-brand-gradient text-primary-foreground transition-all hover:brightness-110 sm:self-end sm:px-6"
      >
        {index === questions.length - 1 ? 'See results' : 'Next question'}
        <ArrowRight data-icon="inline-end" />
      </Button>
    </section>
  )
}
