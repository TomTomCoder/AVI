import { z } from 'zod'

export const modelSchema = z.object({
  parakeetVariant: z.enum(['base', 'large', 'distilled']),
  gemmaVariant: z.enum(['2b', '7b', '7b-it']),
  quantization: z.enum(['none', 'int8', 'int4']).default('int8'),
  useGpu: z.boolean().default(true),
})

export const vibeSchema = z.object({
  sensitivity: z.number().min(0).max(1).default(0.5),
  frequency: z.number().int().min(0).max(10).default(3),
  languages: z.array(z.string()).default(['en']),
})

export const settingsSchema = z.object({
  language: z.string().min(2).max(8),
  darkMode: z.boolean().default(false),
  networkEnabled: z.boolean().default(false), // local-only default
  model: modelSchema,
  vibe: vibeSchema,
})

export type Settings = z.infer<typeof settingsSchema>

// Positive test
settingsSchema.parse({
  language: 'en', darkMode: true, networkEnabled: false,
  model: { parakeetVariant: 'base', gemmaVariant: '2b', quantization: 'int4', useGpu: false },
  vibe: { sensitivity: 0.7, frequency: 4, languages: ['en', 'es'] },
})

// Negative test
try {
  settingsSchema.parse({ language: 'e', networkEnabled: 'yes' as any, model: { parakeetVariant: 'mega' as any, gemmaVariant: '2b', quantization: 'int2' as any, useGpu: 'yes' as any }, vibe: { sensitivity: 2, frequency: -1 } })
} catch (e) {
  // expect ZodError
}