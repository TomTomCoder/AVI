import { z } from 'zod'

export const itoDevSettingsSchema = z.object({
  language: z.string().min(2).max(10),
  globalShortcut: z.string().min(1),
  accessibilityEnabled: z.boolean().default(true),
  autoUpdateEnabled: z.boolean().default(false),
  historyRetentionDays: z.number().int().min(0).max(365).default(30),
  updateChannel: z.enum(['stable', 'beta', 'alpha']).default('stable'),
  authMode: z.enum(['none', 'device', 'browser']).default('none'),
  authClientId: z.string().optional(),
}).superRefine((val, ctx) => {
  if (val.authMode !== 'none' && !val.authClientId) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'authClientId is required when authMode is device or browser',
      path: ['authClientId'],
    })
  }
})

export type ItoDevSettings = z.infer<typeof itoDevSettingsSchema>

export function parseItoSettings(input: unknown): ItoDevSettings {
  return itoDevSettingsSchema.parse(input)
}

// Example
// const settings = parseItoSettings({
//   language: 'en',
//   globalShortcut: 'Ctrl+Shift+I',
//   accessibilityEnabled: true,
//   autoUpdateEnabled: false,
//   historyRetentionDays: 14,
//   updateChannel: 'stable',
//   authMode: 'none',
// })