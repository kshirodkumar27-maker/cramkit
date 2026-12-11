'use client'

import { useState } from 'react'
import { Layers, ListChecks, NotebookText } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { StudyPack } from '@/lib/study-schema'
import { CheatSheet } from './cheat-sheet'
import { Flashcards } from './flashcards'
import { Quiz } from './quiz'

export function StudyResults({ pack }: { pack: StudyPack }) {
  const [tab, setTab] = useState('sheet')

  return (
    <section aria-label="Your study pack" className="flex flex-col gap-5">
      <div className="no-print flex flex-col gap-1 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{pack.subject}</p>
        <h2 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">{pack.title}</h2>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(String(v))} className="gap-5">
        <TabsList className="no-print glass sticky top-16 z-20 grid h-11 w-full grid-cols-3 rounded-xl p-1 md:top-[4.5rem]">
          <TabsTrigger value="sheet" className="h-full rounded-lg data-active:bg-accent dark:data-active:bg-accent">
            <NotebookText />
            <span>Cheat sheet</span>
          </TabsTrigger>
          <TabsTrigger value="cards" className="h-full rounded-lg data-active:bg-accent dark:data-active:bg-accent">
            <Layers />
            <span>Flip-cards</span>
          </TabsTrigger>
          <TabsTrigger value="quiz" className="h-full rounded-lg data-active:bg-accent dark:data-active:bg-accent">
            <ListChecks />
            <span>Quiz</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sheet" className="animate-in fade-in slide-in-from-bottom-1 duration-300">
          <CheatSheet pack={pack} />
        </TabsContent>
        <TabsContent value="cards" className="animate-in fade-in slide-in-from-bottom-1 duration-300">
          <Flashcards cards={pack.flashcards} />
        </TabsContent>
        <TabsContent value="quiz" className="animate-in fade-in slide-in-from-bottom-1 duration-300">
          <Quiz questions={pack.quiz} onReviewCards={() => setTab('cards')} />
        </TabsContent>
      </Tabs>
    </section>
  )
}
