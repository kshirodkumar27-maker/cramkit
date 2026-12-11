import { Lightbulb } from 'lucide-react'
import type { StudyPack } from '@/lib/study-schema'
import { PrintButton } from './print-button'

export function CheatSheet({ pack }: { pack: StudyPack }) {
  const { cheatSheet } = pack
  return (
    <article className="print-sheet glass flex flex-col gap-6 rounded-2xl p-5 md:p-7">
      <header className="flex flex-col gap-3 border-b border-glass-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Cheat sheet · {pack.subject}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-pretty md:text-base">{cheatSheet.overview}</p>
        </div>
        <PrintButton />
      </header>

      <div className="grid gap-x-6 gap-y-6 lg:grid-cols-2">
        {cheatSheet.sections.map((section, i) => (
          <section
            key={section.heading}
            className="flex flex-col gap-2.5 break-inside-avoid animate-in fade-in slide-in-from-bottom-1 fill-mode-both duration-500"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight">
              <span className="h-3.5 w-1 rounded-full bg-brand-gradient" aria-hidden="true" />
              {section.heading}
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-foreground/90">
              {section.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="grid gap-5 border-t border-glass-border pt-5 lg:grid-cols-5">
        <section className="flex flex-col gap-3 lg:col-span-3">
          <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-primary">Key terms</h3>
          <dl className="grid gap-x-4 gap-y-2 text-sm leading-relaxed sm:grid-cols-[auto_1fr]">
            {cheatSheet.keyTerms.map((kt) => (
              <div key={kt.term} className="contents">
                <dt className="font-medium">{kt.term}</dt>
                <dd className="mb-1 text-muted-foreground sm:mb-0">{kt.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-accent/60 p-4 lg:col-span-2">
          <h3 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            <Lightbulb className="size-3.5" aria-hidden="true" />
            Memory tips
          </h3>
          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {cheatSheet.memoryTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  )
}
