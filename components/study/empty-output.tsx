import { Layers, ListChecks, NotebookText } from 'lucide-react'

const OUTPUTS = [
  {
    icon: NotebookText,
    title: 'One-page cheat sheet',
    body: 'Sections, key terms, and memory tips — printable to PDF.',
  },
  {
    icon: Layers,
    title: '10 flip-cards',
    body: 'Tap to flip, shuffle, and track what you already know.',
  },
  {
    icon: ListChecks,
    title: '5-question quiz',
    body: 'Multiple choice with an explanation for every answer.',
  },
]

export function EmptyOutput() {
  return (
    <section
      aria-label="Study pack preview"
      className="glass flex min-h-[28rem] flex-col justify-between gap-8 rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Output</p>
        <h2 className="text-xl font-semibold tracking-tight text-balance md:text-2xl">
          Your study pack will appear here
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Add notes on the left — or pick a demo subject above — then hit generate.
        </p>
      </div>

      <ul className="grid gap-3 lg:grid-cols-3">
        {OUTPUTS.map(({ icon: Icon, title, body }) => (
          <li
            key={title}
            className="flex flex-col gap-3 rounded-xl border border-glass-border bg-background/40 p-4 transition-colors hover:border-primary/30"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
