import { itoDevSettingsSchema } from '../../examples/ito-dev-settings-schema'

function expectPass(input: unknown) {
  const parsed = itoDevSettingsSchema.safeParse(input)
  if (!parsed.success) {
    throw new Error('Expected pass but failed: ' + JSON.stringify(parsed.error.issues))
  }
}

function expectFail(input: unknown) {
  const parsed = itoDevSettingsSchema.safeParse(input)
  if (parsed.success) {
    throw new Error('Expected fail but passed: ' + JSON.stringify(parsed.data))
  }
}

// Positive
expectPass({
  language: 'en',
  globalShortcut: 'Ctrl+Shift+I',
  accessibilityEnabled: true,
  autoUpdateEnabled: false,
  historyRetentionDays: 30,
  updateChannel: 'stable',
  authMode: 'none',
})

// Positive with auth
expectPass({
  language: 'en',
  globalShortcut: 'Ctrl+Shift+U',
  accessibilityEnabled: true,
  autoUpdateEnabled: true,
  historyRetentionDays: 7,
  updateChannel: 'beta',
  authMode: 'device',
  authClientId: 'abc123',
})

// Negative: missing language
expectFail({
  globalShortcut: 'Ctrl+Shift+I',
  accessibilityEnabled: true,
  autoUpdateEnabled: false,
  historyRetentionDays: 30,
  updateChannel: 'stable',
  authMode: 'none',
})

// Negative: bad retention
expectFail({
  language: 'en',
  globalShortcut: 'Ctrl+Shift+I',
  accessibilityEnabled: true,
  autoUpdateEnabled: false,
  historyRetentionDays: -1,
  updateChannel: 'stable',
  authMode: 'none',
})

// Negative: auth without client id
expectFail({
  language: 'en',
  globalShortcut: 'Ctrl+Shift+I',
  accessibilityEnabled: true,
  autoUpdateEnabled: false,
  historyRetentionDays: 30,
  updateChannel: 'stable',
  authMode: 'browser',
})