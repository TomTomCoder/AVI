---
title: Local AI App — Technical Documentation
---

# Local AI App — Technical Documentation

## System Architecture

```mermaid
flowchart LR
  UI[Renderer (React/TS)] -- invoke/listen --> Host[Tauri/Electron Host]
  Host --> VP[Voice Pipeline]
  VP --> Parakeet[Parakeet (ASR/TTS)]
  Host --> TG[Text Generation]
  TG --> Gemma[Gemma (LLM)]
  Host --> VT[Vibe Typing Engine]
  Host --> Cache[Model Cache]
  Host --> GPU[GPU Accel]
  Host --> Store[Settings & History]
  Parakeet -->|transcript| VT
  VT -->|context| Gemma
  Gemma -->|suggestions| UI
  UI -->|settings updates| Host
```

Component Relationships
- Voice Pipeline: audio capture → noise reduction → Parakeet ASR/TTS → stream to UI.
- Text Generation: context assembler → Gemma inference → post-process.
- Vibe Typing: keystroke rhythm analysis → next-token suggestion → adaptive sensitivity.
- Cache/Memory: local model artifacts cache (Parakeet/Gemma; quantized variants).
- GPU Acceleration: use CUDA/Metal if available; fall back to CPU with quantization.

## API Specifications

Commands (Host)
- `voice:start({ deviceId?: string })` → Start live audio capture.
  - 200: `{ started: true }`; 422: validation error; 500: internal.
- `voice:stop()` → Stop capture.
  - 200: `{ stopped: true }`.
- `voice:synthesize({ text, voiceId?: string })` → Parakeet TTS.
  - 200: `{ audioRef: string, sampleRate: number }`.
- `text:generate({ prompt, context, style, language })` → Gemma generation.
  - 200: `{ text: string, tokens: number, latencyMs: number }`.
- `vibe:enable({ sensitivity, frequency })` → Enable vibe typing.
  - 200: `{ enabled: true }`.
- `settings:update(Settings)` → Persist settings.
  - 200: `{ ok: true }`.
- `models:load({ parakeetVariant, gemmaVariant, quantization })`
  - 200: `{ loaded: true }`.
- `models:unload()` → Free models.
  - 200: `{ unloaded: true }`.

Events
- `voice:transcript` `{ text, confidence, ts }`
- `voice:audio` `{ chunkRef, ts }`
- `text:suggestion` `{ candidate, score, ts }`
- `models:loaded`, `models:unloaded`, `settings:updated`

Request/Response Schemas (Zod)

```ts
// docs/examples/ai-app-settings-schema.ts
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
  model: modelSchema,
  vibe: vibeSchema,
})

export type Settings = z.infer<typeof settingsSchema>
```

Status Codes
- 200 OK, 404 Not Found, 422 Unprocessable, 500 Internal.

## Local Storage & Data Models

- File-based only: `settings.json`, `history.json`, `cache/index.json`.
- No external database; all state persists locally on disk.

## Deployment Instructions

Environment
- macOS initially; Linux later.
- Node 18+, Rust toolchain, CUDA/Metal if available; model assets local.

Install
```bash
brew install node rustup
rustup-init -y
# Optional: CUDA toolkit or ROCm depending on GPU
```

Build
```bash
npm install
npm run dev  # start host + renderer
npm run build
```

Configuration
- `AI_APP_CONFIG.json`: model paths, cache dir, GPU flags.

## Security & Authentication
- Local-only; no secrets, no OAuth, no external APIs.
- IPC allowlist; validate all payloads via Zod.

## Performance Benchmarks & Scaling
- Benchmarks: measure ASR latency (Parakeet) and generation latency (Gemma).

```ts
// docs/examples/bench.ts
import { performance } from 'node:perf_hooks'
const t0 = performance.now()
// await generate({ prompt: 'Hello', context: '' })
const t1 = performance.now()
console.log({ latencyMs: t1 - t0 })
```

- Scaling: single-user desktop; offline-only.
- Quantization: prefer `int4` on CPU; `none` when GPU available.

## Error Handling & Logging
- Host logs errors per subsystem: voice, text, models.
- Structured logs; local-only with no remote telemetry.

Cross-References
- See Functional doc for workflows and UI patterns: [Functional](/ai-app/functional)