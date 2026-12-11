import { z } from 'zod'

export const studyPackSchema = z.object({
  title: z.string().describe('Short, specific title for the topic of the notes'),
  subject: z.string().describe('Broad subject area, e.g. Biology, World History, Calculus'),
  cheatSheet: z.object({
    overview: z
      .string()
      .describe('2-3 sentence big-picture summary of what the notes cover'),
    sections: z
      .array(
        z.object({
          heading: z.string(),
          points: z
            .array(z.string())
            .describe('3-5 concise bullet points, each under 25 words'),
        }),
      )
      .describe('3-5 thematic sections covering the core material'),
    keyTerms: z
      .array(z.object({ term: z.string(), definition: z.string() }))
      .describe('5-8 essential terms with one-line definitions'),
    memoryTips: z
      .array(z.string())
      .describe('2-3 mnemonics or memory tricks for the hardest ideas'),
  }),
  flashcards: z
    .array(
      z.object({
        front: z.string().describe('A question, term, or prompt. Under 20 words.'),
        back: z.string().describe('The answer or explanation. Under 40 words.'),
      }),
    )
    .describe('Exactly 10 flashcards'),
  quiz: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).describe('Exactly 4 answer options'),
        correctIndex: z
          .number()
          .int()
          .describe('Zero-based index of the correct option (0-3)'),
        explanation: z
          .string()
          .describe('1-2 sentences explaining why the correct answer is right'),
      }),
    )
    .describe('Exactly 5 multiple-choice questions'),
})

export type StudyPack = z.infer<typeof studyPackSchema>
