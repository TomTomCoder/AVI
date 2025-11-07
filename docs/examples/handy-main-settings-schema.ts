import { z } from 'zod'

export const handySettingsSchema = z.object({
  language: z.string().min(2).max(8),
  pushToTalkKey: z.string().min(1),
  startHidden: z.boolean().default(false),
  outputDeviceId: z.string().optional(),
  modelId: z.string().min(1),
  modelUnloadTimeoutMs: z.number().int().min(0).max(3_600_000).default(60_000),
})

export type HandySettings = z.infer<typeof handySettingsSchema>

// Example usage
handySettingsSchema.parse({
  language: 'en', pushToTalkKey: 'Fn', startHidden: false,
  outputDeviceId: 'default', modelId: 'tiny', modelUnloadTimeoutMs: 1000,
})