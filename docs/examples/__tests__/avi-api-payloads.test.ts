import { z } from 'zod'

const voiceStartSchema = z.object({ deviceId: z.string().optional() })
const textGenerateSchema = z.object({
  prompt: z.string().min(1),
  context: z.string().optional(),
  style: z.string().optional(),
  language: z.string().optional(),
})

// Positive
if (!voiceStartSchema.safeParse({ deviceId: 'default' }).success) {
  throw new Error('voice start should pass')
}
if (!textGenerateSchema.safeParse({ prompt: 'Hello world' }).success) {
  throw new Error('text generate should pass')
}

// Negative
if (voiceStartSchema.safeParse({ deviceId: 123 as any }).success) {
  throw new Error('voice start should fail')
}
if (textGenerateSchema.safeParse({ prompt: '' }).success) {
  throw new Error('text generate should fail')
}