'use client'

import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, RotateCcw, Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { StudyPack } from '@/lib/study-schema'
import { cn } from '@/lib/utils'

type Card = StudyPack['flashcards'][number]

export function Flashcards({ cards: initialCards }: { cards: Card[] }) {
  const [cards, setCards] = useState(initialCards)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState<Set<string>>(new Set())

  const card = cards[index]
  const total = cards.length

  function go(delta: number) {
    setFlipped(false)
    setIndex((i) => (i + delta + total) % total)
  }

  function toggleKnown() {
    setKnown((prev) => {
      const next = new Set(prev)
      if (next.has(card.front)) next.delete(card.front)
      else next.add(card.front)
      return next
    })
  }

  function shuffle() {
    const next = [...cards]
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[next[i], next[j]] = [next[j], next[i]]
    }
    setCards(next)
    setIndex(0)
    setFlipped(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
  }

  const isKnown = known.has(card.front)

  return (
    <section
      aria-label="Flip-cards"
      className="mx-auto flex w-full max-w-2xl flex-col gap-5"
      onKeyDown={handleKeyDown}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-sm text-muted-foreground" aria-live="polite">
          Card <span className="font-semibold text-foreground">{index + 1}</span> of {total}
          <span className="mx-2" aria-hidden="true">·</span>
          {known.size} known
        </p>
        <Button variant="ghost" size="sm" onClick={shuffle}>
          <Shuffle data-icon="inline-start" />
          Shuffle
        </Button>
      </div>

      <div className="perspective-[1400px]">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? 'Show question side' : 'Reveal answer'}
          className="group relative block aspect-[5/3] min-h-60 w-full rounded-2xl text-left outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-ring/40 sm:min-h-72"
        >
          <div
            className={cn(
              'relative size-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none',
              flipped && 'transform-[rotateY(180deg)]',
            )}
          >
            <CardFace side="front" hidden={flipped} label="Question">
              <p className="text-xl font-semibold leading-snug tracking-tight text-balance md:text-2xl">
                {card.front}
              </p>
            </CardFace>
            <CardFace side="back" hidden={!flipped} label="Answer">
              <p className="text-base leading-relaxed text-pretty md:text-lg">{card.back}</p>
            </CardFace>
          </div>
        </button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Tap the card to flip<span className="hidden md:inline"> · ← → to navigate</span>
      </p>

      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
        <Button variant="outline" size="icon-lg" onClick={() => go(-1)} aria-label="Previous card">
          <ChevronLeft />
        </Button>
        <Button
          variant={isKnown ? 'default' : 'secondary'}
          size="lg"
          onClick={toggleKnown}
          aria-pressed={isKnown}
          className={cn('h-11 rounded-xl transition-all', isKnown && 'bg-brand-gradient')}
        >
          {isKnown ? <Check data-icon="inline-start" /> : <RotateCcw data-icon="inline-start" />}
          {isKnown ? 'Got it' : 'Mark as known'}
        </Button>
        <Button variant="outline" size="icon-lg" onClick={() => go(1)} aria-label="Next card">
          <ChevronRight />
        </Button>
      </div>

      <ol className="flex flex-wrap justify-center gap-1.5" aria-label="Jump to card">
        {cards.map((c, i) => (
          <li key={c.front}>
            <button
              type="button"
              onClick={() => {
                setIndex(i)
                setFlipped(false)
              }}
              aria-label={`Card ${i + 1}${known.has(c.front) ? ', known' : ''}`}
              aria-current={i === index ? 'true' : undefined}
              className={cn(
                'h-1.5 w-6 rounded-full bg-muted transition-all duration-300 hover:bg-muted-foreground/40',
                known.has(c.front) && 'bg-primary/40',
                i === index && 'w-10 bg-brand-gradient',
              )}
            />
          </li>
        ))}
      </ol>
    </section>
  )
}

function CardFace({
  side,
  hidden,
  label,
  children,
}: {
  side: 'front' | 'back'
  hidden: boolean
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      aria-hidden={hidden}
      className={cn(
        'glass absolute inset-0 flex flex-col overflow-hidden rounded-2xl backface-hidden',
        side === 'back' && 'transform-[rotateY(180deg)] border-primary/30 bg-accent/70',
      )}
    >
      <div className="h-px shrink-0 bg-brand-gradient opacity-70" />
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-6 md:p-8">
        <span
          className={cn(
            'self-start rounded-md px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-widest',
            side === 'front' ? 'bg-muted text-muted-foreground' : 'bg-brand-gradient text-primary-foreground',
          )}
        >
          {label}
        </span>
        <div className="flex flex-1 items-center">{children}</div>
      </div>
    </div>
  )
}
