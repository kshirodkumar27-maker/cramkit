'use client'

import { useId, useRef, useState } from 'react'
import { Camera, FileText, ImageUp, Loader2, Sparkles, TriangleAlert, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

export type NotesSubmission = { kind: 'image'; file: File } | { kind: 'text'; text: string }
export type InputMode = 'photo' | 'text'

const MIN_CHARS = 40
const MAX_CHARS = 30_000

export function NotesInput({
  mode,
  onModeChange,
  text,
  onTextChange,
  onSubmit,
  error,
  loading,
  hasResults,
}: {
  mode: InputMode
  onModeChange: (mode: InputMode) => void
  text: string
  onTextChange: (text: string) => void
  onSubmit: (submission: NotesSubmission) => void
  error: string | null
  loading: boolean
  hasResults: boolean
}) {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)
  const cameraRef = useRef<HTMLInputElement>(null)
  const libraryRef = useRef<HTMLInputElement>(null)
  const textId = useId()
  const errorId = useId()

  function selectFile(next: File | undefined | null) {
    setLocalError(null)
    if (!next) return
    if (!next.type.startsWith('image/')) {
      setLocalError('That file isn’t an image. Try a JPG or PNG photo of your notes.')
      return
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(next)
    setPreviewUrl(URL.createObjectURL(next))
  }

  function clearFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl(null)
    if (cameraRef.current) cameraRef.current.value = ''
    if (libraryRef.current) libraryRef.current.value = ''
  }

  const trimmedLength = text.trim().length
  const canSubmit =
    !loading &&
    (mode === 'photo' ? Boolean(file) : trimmedLength >= MIN_CHARS && trimmedLength <= MAX_CHARS)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    if (mode === 'photo' && file) onSubmit({ kind: 'image', file })
    else onSubmit({ kind: 'text', text })
  }

  const shownError = localError ?? error

  return (
    <form
      onSubmit={handleSubmit}
      className="glass flex flex-col gap-5 rounded-2xl p-4 md:p-5"
      aria-describedby={shownError ? errorId : undefined}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Input</p>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span
            className={cn('size-1.5 rounded-full', loading ? 'animate-pulse bg-primary' : 'bg-muted-foreground/50')}
            aria-hidden="true"
          />
          {loading ? 'Generating' : 'Ready'}
        </span>
      </div>

      <Tabs value={mode} onValueChange={(v) => onModeChange(v as InputMode)} className="gap-4">
        <TabsList className="grid h-10 w-full grid-cols-2 rounded-xl bg-muted/60 p-1">
          <TabsTrigger value="text" className="h-full rounded-lg data-active:bg-card dark:data-active:bg-accent">
            <FileText />
            Paste text
          </TabsTrigger>
          <TabsTrigger value="photo" className="h-full rounded-lg data-active:bg-card dark:data-active:bg-accent">
            <Camera />
            Photo of notes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="flex flex-col gap-2">
          <label htmlFor={textId} className="sr-only">
            Your study notes
          </label>
          <Textarea
            id={textId}
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Paste lecture notes, a textbook section, or anything you need to learn…"
            className="min-h-64 resize-y rounded-xl border-glass-border bg-background/50 text-sm leading-6 transition-colors focus-visible:border-primary/50 md:min-h-80 lg:min-h-96"
            maxLength={MAX_CHARS + 1000}
          />
          <p
            className={cn(
              'text-right font-mono text-xs text-muted-foreground',
              trimmedLength > MAX_CHARS && 'text-destructive',
            )}
          >
            {trimmedLength.toLocaleString()} / {MAX_CHARS.toLocaleString()}
            {trimmedLength > 0 && trimmedLength < MIN_CHARS && ' · add a bit more'}
          </p>
        </TabsContent>

        <TabsContent value="photo">
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => selectFile(e.target.files?.[0])}
          />
          <input
            ref={libraryRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/*"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => selectFile(e.target.files?.[0])}
          />

          {previewUrl && file ? (
            <div className="overflow-hidden rounded-xl border border-glass-border bg-background/50 animate-in fade-in zoom-in-95 duration-300">
              {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
              <img
                src={previewUrl}
                alt="Preview of your uploaded notes"
                className="mx-auto max-h-80 w-auto object-contain"
              />
              <div className="flex items-center justify-between gap-3 border-t border-glass-border px-4 py-2.5">
                <p className="truncate text-sm text-muted-foreground">{file.name}</p>
                <Button type="button" variant="ghost" size="sm" onClick={clearFile}>
                  <X data-icon="inline-start" />
                  Remove
                </Button>
              </div>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                selectFile(e.dataTransfer.files?.[0])
              }}
              className={cn(
                'flex min-h-64 flex-col items-center justify-center gap-5 rounded-xl border border-dashed border-input bg-background/30 px-4 py-10 text-center transition-all duration-200 md:min-h-80 lg:min-h-96',
                isDragging && 'scale-[1.01] border-primary bg-primary/5',
              )}
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                <ImageUp className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-base font-medium">Add a photo of your notes</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <span className="hidden md:inline">Drag and drop, or choose a file. </span>
                  Handwritten or printed — good lighting helps.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <Button type="button" className="md:hidden" onClick={() => cameraRef.current?.click()}>
                  <Camera data-icon="inline-start" />
                  Take photo
                </Button>
                <Button type="button" variant="outline" onClick={() => libraryRef.current?.click()}>
                  <ImageUp data-icon="inline-start" />
                  Choose image
                </Button>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {shownError && (
        <div
          id={errorId}
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-3 text-sm animate-in fade-in slide-in-from-top-1 duration-300"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-medium text-destructive">Generation failed</p>
            <p className="break-words leading-relaxed text-foreground/90">{shownError}</p>
          </div>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={!canSubmit}
        className="group h-11 w-full rounded-xl bg-brand-gradient text-sm font-medium text-primary-foreground shadow-[0_8px_24px_-8px_var(--brand)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_10px_30px_-8px_var(--brand-2)] active:scale-[0.99] disabled:opacity-50 disabled:shadow-none"
      >
        {loading ? (
          <Loader2 data-icon="inline-start" className="animate-spin" />
        ) : (
          <Sparkles data-icon="inline-start" className="transition-transform duration-300 group-hover:rotate-12" />
        )}
        {loading ? 'Generating…' : hasResults ? 'Regenerate study pack' : 'Generate study pack'}
      </Button>
    </form>
  )
}
