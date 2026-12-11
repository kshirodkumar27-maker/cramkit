import { Atom, Dna, FlaskConical, Sparkles } from 'lucide-react'
import { DEMO_SUBJECTS, type DemoSubject } from '@/lib/demo-notes'
import { cn } from '@/lib/utils'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  em: Atom,
  orgo: FlaskConical,
  cell: Dna,
}

export function Hero({
  onPickDemo,
  activeDemo,
}: {
  onPickDemo: (subject: DemoSubject) => void
  activeDemo: string | null
}) {
  return (
    <section className="no-print flex flex-col items-center gap-6 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500">
        <span className="flex size-4 items-center justify-center rounded-full bg-brand-gradient">
          <Sparkles className="size-2.5 text-primary-foreground" aria-hidden="true" />
        </span>
        AI Study Engine
      </span>

      <h1
        className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tighter text-balance animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700 sm:text-5xl md:text-6xl"
        style={{ animationDelay: '80ms' }}
      >
        Turn any notes into an <span className="text-brand-gradient">exam-ready</span> study pack.
      </h1>

      <p
        className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700 md:text-lg"
        style={{ animationDelay: '140ms' }}
      >
        Snap handwritten notes or paste study text. Get a one-page cheat sheet, 10 flip-cards,
        and a 5-question quiz with explanations.
      </p>

      <div
        className="flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700"
        style={{ animationDelay: '200ms' }}
      >
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Try a demo subject
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {DEMO_SUBJECTS.map((subject) => {
            const Icon = ICONS[subject.id] ?? Sparkles
            const active = activeDemo === subject.id
            return (
              <li key={subject.id}>
                <button
                  type="button"
                  onClick={() => onPickDemo(subject)}
                  aria-pressed={active}
                  className={cn(
                    'group inline-flex h-9 items-center gap-2 rounded-full border border-glass-border bg-glass px-3.5 text-sm font-medium backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-0',
                    active ? 'border-primary/50 text-foreground ring-1 ring-primary/30' : 'text-muted-foreground',
                  )}
                >
                  <Icon
                    className={cn(
                      'size-4 transition-colors',
                      active ? 'text-primary' : 'text-muted-foreground group-hover:text-primary',
                    )}
                  />
                  {subject.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
