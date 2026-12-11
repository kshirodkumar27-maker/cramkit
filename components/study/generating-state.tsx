import { Sparkles } from 'lucide-react'

const STEPS = ['Reading your notes', 'Writing the cheat sheet', 'Making 10 flip-cards', 'Drafting 5 quiz questions']

export function GeneratingState() {
  return (
    <section
      aria-live="polite"
      aria-busy="true"
      className="glass flex min-h-[28rem] flex-col gap-8 rounded-2xl p-6 md:p-8"
    >
      <div className="flex items-center gap-4">
        <span className="relative flex size-11 items-center justify-center rounded-xl bg-brand-gradient text-primary-foreground">
          <span className="absolute inset-0 animate-ping rounded-xl bg-brand-gradient opacity-30" aria-hidden="true" />
          <Sparkles className="relative size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-0.5">
          <h2 className="text-lg font-semibold tracking-tight md:text-xl">Building your study pack</h2>
          <p className="text-sm text-muted-foreground">Usually 10–30 seconds.</p>
        </div>
      </div>

      <ol className="flex flex-col gap-2">
        {STEPS.map((step, i) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-xl border border-glass-border bg-background/40 px-4 py-3 text-sm animate-in fade-in slide-in-from-left-2 fill-mode-both"
            style={{ animationDelay: `${i * 1600}ms`, animationDuration: '500ms' }}
          >
            <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-primary" aria-hidden="true" />
            {step}…
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-3" aria-hidden="true">
        {[100, 92, 78].map((w, i) => (
          <div
            key={w}
            className="h-3 animate-pulse rounded-full bg-muted"
            style={{ width: `${w}%`, animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </section>
  )
}
