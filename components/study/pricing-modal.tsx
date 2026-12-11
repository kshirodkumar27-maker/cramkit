'use client'

import { useEffect } from 'react'
import { Check, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const FREE_LIMIT = 2

const proFeatures = [
  'Unlimited study packs',
  'Unlimited flashcards & quiz questions per pack',
  'Priority generation queue',
  'Photo notes with handwriting recognition',
]

export function PricingModal({
  open,
  usedCount,
  onClose,
}: {
  open: boolean
  usedCount: number
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const remaining = Math.max(0, FREE_LIMIT - usedCount)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-modal-title"
      className="no-print fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
    >
      <button
        type="button"
        aria-label="Close pricing"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 cursor-default"
      />

      <div className="glass relative z-10 w-full max-w-lg rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 sm:p-8">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3"
        >
          <X />
        </Button>

        <div className="flex flex-col gap-2 pr-8">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand-gradient text-primary-foreground shadow-[0_8px_24px_-8px_var(--brand)]">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <h2 id="pricing-modal-title" className="text-xl font-semibold tracking-tight">
            You’ve used your free study packs
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {remaining === 0
              ? 'That was your last free study pack. Upgrade to keep generating flashcards, quizzes, and cheat sheets.'
              : `You have ${remaining} free ${remaining === 1 ? 'study pack' : 'study packs'} left. Upgrade now for unlimited generations.`}
          </p>
        </div>

        <div className="mt-6 grid gap-3">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-glass-border bg-background/50 p-4">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium">Free</p>
              <p className="text-xs text-muted-foreground">
                {remaining} of {FREE_LIMIT} packs remaining
              </p>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              Keep going
            </Button>
          </div>

          <div className="relative flex flex-col gap-4 rounded-xl border-2 border-primary/60 bg-background/50 p-4">
            <span className="absolute -top-2.5 right-4 rounded-full bg-brand-gradient px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
              Best value
            </span>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium">Cramkit Pro</p>
              <p className="text-sm">
                <span className="text-lg font-semibold">$9</span>
                <span className="text-muted-foreground"> / month</span>
              </p>
            </div>
            <ul className="flex flex-col gap-2">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-foreground/90">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              size="lg"
              onClick={onClose}
              className={cn(
                'h-11 w-full rounded-xl bg-brand-gradient text-sm font-medium text-primary-foreground',
                'shadow-[0_8px_24px_-8px_var(--brand)] transition-all duration-200 hover:brightness-110 active:scale-[0.99]',
              )}
            >
              Upgrade to Pro
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Cancel anytime. Payments aren’t set up yet — this is a preview.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
