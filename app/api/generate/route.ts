import { ApiError, GoogleGenAI, type Part } from '@google/genai'
import { z } from 'zod'
import { studyPackSchema, type StudyPack } from '@/lib/study-schema'

export const maxDuration = 60

// gemini-2.5-flash returns 404 for newly created API keys, so default to its successor.
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash'
const FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-flash-latest']
const RETRYABLE_STATUSES = new Set([429, 500, 503, 504])
const MAX_IMAGE_BYTES = 4 * 1024 * 1024
const MAX_TEXT_CHARS = 30_000
const MIN_TEXT_CHARS = 40
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

const SYSTEM_PROMPT = `You are an expert study coach. Turn a student's notes into a study pack.
Rules:
- Stay faithful to the notes. Fix obvious transcription errors, but do not invent unrelated material.
- If the notes are brief, you may add closely related, widely accepted context to fill gaps.
- The cheat sheet must fit on one printed page: be dense and concise.
- Produce exactly 10 flashcards and exactly 5 quiz questions with exactly 4 options each.
- Quiz distractors must be plausible. Vary the position of the correct answer.
- If the image contains no readable study material, set title to "UNREADABLE".`

const responseJsonSchema = z.toJSONSchema(studyPackSchema)

function errorResponse(message: string, status = 400) {
  return Response.json({ error: message }, { status })
}

function isValidPack(pack: StudyPack) {
  return (
    pack.flashcards.length >= 5 &&
    pack.quiz.length >= 3 &&
    pack.quiz.every(
      (q) =>
        q.options.length >= 2 &&
        q.correctIndex >= 0 &&
        q.correctIndex < q.options.length,
    )
  )
}

function describeGeminiError(error: unknown) {
  if (error instanceof ApiError) {
    let detail = error.message
    try {
      const parsed = JSON.parse(error.message.slice(error.message.indexOf('{')))
      detail = parsed?.error?.message ?? detail
    } catch {
      // message was not JSON; keep it as-is
    }
    return { status: error.status || 502, message: `Gemini API error (${error.status}): ${detail}` }
  }
  if (error instanceof Error) {
    return { status: 502, message: `Gemini request failed: ${error.message}` }
  }
  return { status: 502, message: 'Gemini request failed with an unknown error.' }
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return errorResponse(
      'GEMINI_API_KEY is not set. Add it in the Vars section of project settings.',
      500,
    )
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return errorResponse('Invalid request.')
  }

  const text = form.get('text')
  const image = form.get('image')
  const parts: Part[] = []

  if (image instanceof File && image.size > 0) {
    if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
      return errorResponse('Please upload a JPG, PNG, or WebP image.')
    }
    if (image.size > MAX_IMAGE_BYTES) {
      return errorResponse('That image is too large. Try a smaller photo (under 4 MB).')
    }
    parts.push({
      text: 'Here is a photo of my handwritten or printed study notes. Read them carefully and build my study pack.',
    })
    parts.push({
      inlineData: {
        mimeType: image.type,
        data: Buffer.from(await image.arrayBuffer()).toString('base64'),
      },
    })
  } else if (typeof text === 'string') {
    const trimmed = text.trim()
    if (trimmed.length < MIN_TEXT_CHARS) {
      return errorResponse('Add a bit more text — at least a few sentences of notes.')
    }
    if (trimmed.length > MAX_TEXT_CHARS) {
      return errorResponse('That is a lot of text! Please keep it under 30,000 characters.')
    }
    parts.push({
      text: `Here are my study notes. Build my study pack.\n\n<notes>\n${trimmed}\n</notes>`,
    })
  } else {
    return errorResponse('Upload a photo or paste some study text.')
  }

  let rawText: string | undefined
  try {
    const ai = new GoogleGenAI({ apiKey })
    const models = [...new Set([MODEL, ...FALLBACK_MODELS])]
    let response: Awaited<ReturnType<typeof ai.models.generateContent>> | undefined
    for (let i = 0; i < models.length; i++) {
      try {
        response = await ai.models.generateContent({
          model: models[i],
          contents: [{ role: 'user', parts }],
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseJsonSchema,
          },
        })
        break
      } catch (error) {
        const { status } = describeGeminiError(error)
        const isLast = i === models.length - 1
        if (isLast || !RETRYABLE_STATUSES.has(status)) throw error
        console.warn(`[v0] Gemini model ${models[i]} unavailable (${status}); trying ${models[i + 1]}`)
      }
    }
    if (!response) throw new Error('Gemini did not return a response.')
    rawText = response.text
    if (!rawText) {
      const reason = response.candidates?.[0]?.finishReason ?? response.promptFeedback?.blockReason
      return errorResponse(
        `Gemini returned an empty response${reason ? ` (reason: ${reason})` : ''}.`,
        502,
      )
    }
  } catch (error) {
    console.error('[v0] Gemini generation failed:', error)
    const { status, message } = describeGeminiError(error)
    return errorResponse(message, status >= 400 && status < 600 ? status : 502)
  }

  let json: unknown
  try {
    json = JSON.parse(rawText)
  } catch {
    return errorResponse('Gemini returned malformed JSON. Please try again.', 502)
  }

  const parsed = studyPackSchema.safeParse(json)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return errorResponse(
      `Gemini response did not match the expected format${
        issue ? ` (${issue.path.join('.') || 'root'}: ${issue.message})` : ''
      }. Please try again.`,
      502,
    )
  }

  const pack = parsed.data
  if (pack.title.trim().toUpperCase() === 'UNREADABLE') {
    return errorResponse(
      "We couldn't read any notes in that photo. Try a clearer, well-lit shot.",
      422,
    )
  }
  if (!isValidPack(pack)) {
    return errorResponse('Generation came back incomplete. Please try again.', 502)
  }

  return Response.json({
    ...pack,
    flashcards: pack.flashcards.slice(0, 10),
    quiz: pack.quiz.slice(0, 5),
  } satisfies StudyPack)
}
