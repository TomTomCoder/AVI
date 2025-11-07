import { handySettingsSchema } from '../handy-main-settings-schema'

function expectPass() {
  handySettingsSchema.parse({
    language: 'en', pushToTalkKey: 'Cmd', startHidden: true,
    outputDeviceId: 'default', modelId: 'base', modelUnloadTimeoutMs: 1000,
  })
}

function expectFail() {
  let failed = false
  try {
    // invalid language, empty modelId, negative timeout
    handySettingsSchema.parse({
      language: 'e', pushToTalkKey: '', startHidden: 'no' as any,
      modelId: '', modelUnloadTimeoutMs: -1,
    } as any)
  } catch (e) { failed = true }
  if (!failed) throw new Error('Expected validation to fail')
}

expectPass()
expectFail()
console.log('Handy-main settings schema tests: OK')