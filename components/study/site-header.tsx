import { ThemeToggle } from './theme-toggle'

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-glass-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 md:px-8">
        <a href="/" className="flex items-center gap-2.5" aria-label="Cramkit home">
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-lg bg-brand-gradient text-xs font-bold text-primary-foreground shadow-[0_0_0_1px_oklch(1_0_0/0.15)_inset]"
          >
            C
          </span>
          <span className="text-[15px] font-semibold tracking-tight">Cramkit</span>
        </a>
        <div className="flex items-center gap-3">
          <p className="hidden font-mono text-xs text-muted-foreground sm:block">
            notes → sheet · cards · quiz
          </p>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
