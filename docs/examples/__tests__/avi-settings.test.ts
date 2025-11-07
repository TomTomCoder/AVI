import { settingsSchema } from '../avi-settings-schema'

function expectPass() {
  settingsSchema.parse({
    language: 'en', darkMode: true, networkEnabled: false,
    model: { parakeetVariant: 'base', gemmaVariant: '2b', quantization: 'int8', useGpu: true },
    vibe: { sensitivity: 0.5, frequency: 3, languages: ['en'] },
  })
}

function expectFail() {
  let failed = false
  try {
    // invalid language and networkEnabled type
    settingsSchema.parse({
      language: 'e', networkEnabled: 'yes' as any,
      model: { parakeetVariant: 'mega' as any, gemmaVariant: '2b', quantization: 'int2' as any, useGpu: 'no' as any },
      vibe: { sensitivity: 2, frequency: -1, languages: [] },
    })
  } catch (e) { failed = true }
  if (!failed) throw new Error('Expected validation to fail')
}

expectPass()
expectFail()
console.log('AVI settings schema tests: OK')