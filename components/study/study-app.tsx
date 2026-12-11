'use client'

import { useRef, useState } from 'react'
import type { StudyPack } from '@/lib/study-schema'
import { compressImage } from '@/lib/compress-image'
import type { DemoSubject } from '@/lib/demo-notes'
import { NotesInput, type InputMode, type NotesSubmission } from './notes-input'
import { GeneratingState } from './generating-state'
import { SiteHeader } from './site-header'
import { Hero } from './hero'
import { EmptyOutput } from './empty-output'
import { StudyResults } from './study-results'
import { Faq } from './faq'
import { PricingModal } from './pricing-modal'

type Status = 'idle' | 'loading' | 'done'

const FREE_LIMIT = 2
const FREE_GENERATIONS_KEY = 'cramkit.free-generations'

function readFreeGenerationCount(): number {
  try {
    const raw = localStorage.getItem(FREE_GENERATIONS_KEY)
    const parsed = raw === null ? 0 : Number.parseInt(raw, 10)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

function recordFreeGeneration(): void {
  try {
    localStorage.setItem(FREE_GENERATIONS_KEY, String(readFreeGenerationCount() + 1))
  } catch {
    // storage unavailable (private mode); allow generation rather than block
  }
}

export function StudyApp() {
  const [status, setStatus] = useState<Status>('idle')
  const [pack, setPack] = useState<StudyPack | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [generationsUsed, setGenerationsUsed] = useState(0)
  const [pricingOpen, setPricingOpen] = useState(false)
  const [mode, setMode] = useState<InputMode>('text')
  const [text, setText] = useState('')
  const [activeDemo, setActiveDemo] = useState<string | null>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLDivElement>(null)

  function scrollIntoViewOnMobile(el: HTMLElement | null) {
    if (!el || window.matchMedia('(min-width: 768px)').matches) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function loadDemo(subject: DemoSubject) {
    setMode('text')
    setText(subject.notes)
    setActiveDemo(subject.id)
    setError(null)
    scrollIntoViewOnMobile(inputRef.current)
  }

  async function handleSubmit(submission: NotesSubmission) {
    setError(null)
    const used = readFreeGenerationCount()
    setGenerationsUsed(used)
    if (used >= FREE_LIMIT) {
      setPricingOpen(true)
      return
    }
    setStatus('loading')
    scrollIntoViewOnMobile(outputRef.current)
    try {
      const body = new FormData()
      if (submission.kind === 'image') {
        const blob = await compressImage(submission.file)
        body.append('image', blob, 'notes.jpg')
      } else {
        body.append('text', submission.text)
      }
      const res = await fetch('/api/generate', { method: 'POST', body })
      const raw = await res.text()
      let data: unknown = null
      try {
        data = JSON.parse(raw)
      } catch {
        // non-JSON body (e.g. a platform error page); surfaced below
      }
      if (!res.ok) {
        const apiError =
          data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
            ? data.error
            : null
        throw new Error(
          apiError ??
            `Request failed with ${res.status} ${res.statusText || ''}`.trim() +
              (raw ? `: ${raw.slice(0, 300)}` : '.'),
        )
      }
      if (!data) throw new Error('The server returned an invalid response.')
      recordFreeGeneration()
      setGenerationsUsed((n) => n + 1)
      setPack(data as StudyPack)
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setStatus(pack ? 'done' : 'idle')
    }
  }

  return (
    <div className="flex min-h-dvh flex-col app-backdrop">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 pb-16 pt-10 md:gap-12 md:px-8 md:pt-16">
        <Hero onPickDemo={loadDemo} activeDemo={activeDemo} />

        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          <div
            ref={inputRef}
            className="no-print scroll-mt-20 animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-700 md:sticky md:top-20"
            style={{ animationDelay: '240ms' }}
          >
            <NotesInput
              mode={mode}
              onModeChange={setMode}
              text={text}
              onTextChange={(value) => {
                setText(value)
                setActiveDemo(null)
              }}
              onSubmit={handleSubmit}
              error={error}
              loading={status === 'loading'}
              hasResults={Boolean(pack)}
            />
          </div>

          <div
            ref={outputRef}
            className="scroll-mt-20 animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-700"
            style={{ animationDelay: '320ms' }}
          >
            {status === 'loading' && <GeneratingState />}
            {status === 'idle' && <EmptyOutput />}
            {status === 'done' && pack && <StudyResults key={pack.title} pack={pack} />}
          </div>
        </div>

        <Faq />
      </main>

      <PricingModal open={pricingOpen} usedCount={generationsUsed} onClose={() => setPricingOpen(false)} />
    </div>
  )
}
