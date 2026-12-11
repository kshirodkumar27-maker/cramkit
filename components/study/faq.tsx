'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const FAQS: { question: string; answer: string }[] = [
  {
    question: 'How does Cramkit work with handwritten notes?',
    answer:
      'Take a photo of your handwritten notes — even with your phone camera. Cramkit reads the handwriting (good lighting helps), pulls out the key concepts, and turns them into a cheat sheet, flashcards, and a quiz. You can also just paste typed text instead.',
  },
  {
    question: 'Which subjects and exams does it support?',
    answer:
      'Any subject you can take notes on: biology, chemistry, history, law, medicine, engineering, languages and more. Cramkit works from your own material, so it adapts to your course level — from high school finals to university and professional exams.',
  },
  {
    question: 'Can I use Cramkit on my phone, tablet, and laptop?',
    answer:
      'Yes. Cramkit runs entirely in your browser, so it works on any device without installing anything. On your phone you can snap a photo of your notes directly, and your study packs are ready to review on any screen.',
  },
  {
    question: 'How many study packs can I generate for free?',
    answer:
      'Every visitor gets 2 free study packs — each one includes a cheat sheet, 10 flashcards, and a 5-question quiz. A pack that fails to generate doesn’t use up a credit. After that, Cramkit Pro gives you unlimited generations for $9/month.',
  },
  {
    question: 'Are my uploaded notes kept private?',
    answer:
      'Yes. Your notes are only used to generate your study pack and are never shared with other users or published anywhere. Your study activity stays tied to your own browser.',
  },
  {
    question: 'How do I export or print my cheat sheet as a PDF?',
    answer:
      'Open your study pack and hit the print button. From your browser’s print dialog, choose “Save as PDF” as the destination. The page is formatted to print cleanly — controls and buttons are automatically left out of the PDF.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      aria-labelledby="faq-heading"
      className="no-print mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 md:px-8"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">FAQ</p>
        <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
          Questions, answered
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Everything you need to know before turning your notes into a study pack.
        </p>
      </div>

      <div className="glass flex flex-col gap-2 rounded-2xl p-3 md:p-4">
        {FAQS.map((item, index) => {
          const open = openIndex === index
          return (
            <div
              key={item.question}
              className={cn(
                'rounded-xl border transition-colors duration-200',
                open ? 'border-primary/30 bg-background/50' : 'border-glass-border bg-background/30',
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:text-[0.95rem]"
                >
                  {item.question}
                  <ChevronDown
                    className={cn(
                      'size-4 shrink-0 text-muted-foreground transition-transform duration-300',
                      open && 'rotate-180 text-primary',
                    )}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={`faq-panel-${index}`}
                aria-hidden={!open}
                className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out data-[open]:grid-rows-[1fr]"
                data-open={open ? '' : undefined}
              >
                <div className="overflow-hidden">
                  <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
