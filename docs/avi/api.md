# AVI API Reference

AVI exposes a local IPC API between the Tauri host (Rust) and the React renderer. All payloads are JSON and validated with Zod.

## IPC Commands

| Command | Payload | Response | Status |
|---------|---------|----------|--------|
| `voice:start` | `{ deviceId?: string }` | `{ started: true }` | 200 |
| `voice:stop` | — | `{ stopped: true }` | 200 |
| `voice:synthesize` | `{ text: string; voiceId?: string }` | `{ audioRef: string }` | 200 |
| `text:generate` | `{ prompt: string; context?: string; style?: string; language?: string }` | `{ text: string; tokens: number; latencyMs: number }` | 200 |
| `vibe:enable` | `{ sensitivity: number; frequency: number }` | `{ enabled: true }` | 200 |
| `vibe:disable` | — | `{ disabled: true }` | 200 |
| `settings:update` | `Settings` (see schema) | `{ ok: true }` | 200 |
| `settings:get` | — | `Settings` | 200 |
| `history:list` | `{ limit?: number }` | `{ items: HistoryItem[] }` | 200 |
| `history:clear` | — | `{ cleared: true }` | 200 |
| `models:load` | `{ parakeetVariant: string; gemmaVariant: string; quantization: string }` | `{ loaded: true }` | 200 |
| `models:unload` | — | `{ unloaded: true }` | 200 |

## IPC Events (Renderer → Host)

| Event | Payload |
|-------|---------|
| `voice:transcript` | `{ text: string; confidence: number; ts: number }` |
| `voice:audio` | `{ chunkRef: string; ts: number }` |
| `text:suggestion` | `{ candidate: string; score: number; ts: number }` |
| `models:loaded` | `{ parakeetVariant: string; gemmaVariant: string }` |
| `models:unloaded` | — |
| `settings:updated` | `Settings` |

## Zod Schemas

```ts
// docs/examples/avi-settings-schema.ts
import { z } from 'zod'

const modelSchema = z.object({
  parakeetVariant: z.enum(['base','large','distilled']),
  gemmaVariant: z.enum(['2b','7b','7b-it']),
  quantization: z.enum(['none','int8','int4']).default('int8'),
  useGpu: z.boolean().default(true),
})

const vibeSchema = z.object({
  sensitivity: z.number().min(0).max(1).default(0.5),
  frequency: z.number().int().min(0).max(10).default(3),
  languages: z.array(z.string()).default(['en']),
})

export const settingsSchema = z.object({
  language: z.string().min(2).max(8),
  darkMode: z.boolean().default(false),
  model: modelSchema,
  vibe: vibeSchema,
  networkEnabled: z.boolean().default(false), // local-only flag
})

export type Settings = z.infer<typeof settingsSchema>
```

### Payload Schemas
```ts
import { z } from 'zod'
export const voiceStartSchema = z.object({ deviceId: z.string().optional() })
export const textGenerateSchema = z.object({
  prompt: z.string().min(1),
  context: z.string().optional(),
  style: z.string().optional(),
  language: z.string().optional(),
})
export const vibeEnableSchema = z.object({ sensitivity: z.number().min(0).max(1), frequency: z.number().int().min(0).max(10) })
```

## Status Codes

| Code | Meaning | Client Action |
|------|---------|---------------|
| 200 | OK | Continue |
| 404 | Resource not found | Retry with valid ID |
| 422 | Validation error | Show field-level feedback |
| 500 | Internal error | Log & show generic message |

## Error Shape

```json
{
  "status": 422,
  "error": "ValidationError",
  "details": [
    { "field": "vibe.sensitivity", "message": "Expected number, received string" }
  ]
}
```

## Example Invocation (Renderer)

```ts
import { invoke } from '@tauri-apps/api/core'

const settings = await invoke('settings:get')
await invoke('voice:start', { deviceId: 'default' })
```

## Example Listener (Renderer)

```ts
import { listen } from '@tauri-apps/api/event'

listen('voice:transcript', (event) => {
  insertTextAtCaret(event.payload.text)
})
```

## Rate Limits

- Voice capture: none (hardware bound)  
- Text generation: 4 concurrent requests max  
- Model loading: serialized (one at a time)

## Versioning

API version is coupled to the app version. Breaking changes bump minor (x.Y.z); additions bump patch (x.y.Z).
## Tests
- Settings: `docs/examples/__tests__/avi-settings.test.ts`
- Payloads: `docs/examples/__tests__/avi-api-payloads.test.ts`