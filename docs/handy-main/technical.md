---
title: Handy-main Technical Documentation
---

# Handy-main Technical Documentation

## System Architecture

```mermaid
flowchart LR
  UI[React Renderer] -- invoke/listen --> Tauri[Tauri Core (Rust)]
  Tauri --> AM[AudioRecordingManager]
  Tauri --> MM[ModelManager]
  Tauri --> TM[TranscriptionManager]
  Tauri --> HM[HistoryManager]
  Tauri --> Tray[Tray & Shortcuts]
  AM -- mic frames --> TM
  MM -- load/unload --> TM
  TM -- transcript --> UI
  HM -- save/read --> UI
```

Component Relationships
- `src-tauri/src/lib.rs`: initializes managers, tray, global shortcuts, activation policy.
- `src/components/**` and `src/hooks/**`: UI calls `@tauri-apps/api` `invoke`/`listen` to communicate.

## API Specifications

Tauri Commands (subset; see `src-tauri/src/lib.rs` for full list)
- `start_recording()`: Begin audio capture.
  - Request: `{ deviceId?: string }`
  - Response: `{ started: boolean }` (200) | Error (4xx/5xx)
- `stop_recording()`: Stop audio capture.
  - Response: `{ stopped: boolean }`
- `update_settings(payload)`: Persist app settings.
  - Request: Zod-validated payload (see below)
  - Response: `{ ok: true }`
- `list_models()`: Enumerate available local STT models.
  - Response: `{ models: Array<{ id: string; name: string; sizeMB: number }> }`
- `load_model(id)`: Load selected STT model.
  - Response: `{ loaded: boolean }`
- `unload_model()`: Unload current model.
  - Response: `{ unloaded: boolean }`
- `transcribe_audio(chunkRef)`: Transcribe captured audio buffer/ref.
  - Response: `{ text: string; language?: string; confidence?: number }`
- `get_history()`: Read local history entries.
  - Response: `{ items: Array<{ id: string; text: string; ts: number }> }`
- `clear_history()`: Remove all history.
  - Response: `{ cleared: boolean }`
- `check_for_updates()`: Query for updates (UI helper).
  - Response: `{ available: boolean; version?: string }`

Events
- `recording:started`, `recording:stopped`, `model:loaded`, `model:unloaded`, `transcription:completed`, `settings:updated`.

Validation (Zod)

```ts
// docs/examples/handy-main-settings-schema.ts
import { handySettingsSchema } from '../examples/handy-main-settings-schema'
export type Settings = import('../examples/handy-main-settings-schema').HandySettings

// Validate before invoking host commands
handySettingsSchema.parse({
  language: 'en', pushToTalkKey: 'Fn', startHidden: false,
  outputDeviceId: 'default', modelId: 'tiny', modelUnloadTimeoutMs: 1000,
})
```

Status Codes
- Success: 200
- Validation error: 422
- Not found: 404
- Internal: 500

## Database Schema & Data Models

Local Storage (files)
- `settings.json`: `{ language, pushToTalkKey, startHidden, outputDeviceId, modelId, modelUnloadTimeoutMs }`
- `history.json`: `[{ id, text, ts }]`

## Deployment Instructions

Environment Setup
- macOS with Xcode CLT and Rust toolchain (`brew install rustup` then `rustup-init`).
- Node.js 18+ (`brew install node`).
- Tauri prerequisites (macOS entitlements in `src-tauri/Entitlements.plist`).

Dependencies & Commands
```bash
cd Handy-main
npm install
npm run tauri dev
npm run tauri build
```

Configuration
- `src-tauri/tauri.conf.json`: bundle identifiers, entitlements, icon resources.
- `src-tauri/Info.plist`: macOS permissions (microphone, accessibility as needed).

## Security Considerations
- IPC: Use Tauri `invoke` with strict command allowlist; avoid arbitrary file access.
- Permissions: Microphone access; consider sandboxing and hardened runtime.
- Secrets: None stored; do not embed tokens in the renderer.

## Accessibility & i18n
- WCAG 2.1 AA: keyboard navigable controls, ARIA labels, high contrast.
- Wrap user-visible strings with Lingui macros `Trans`/`t`.

Example
```tsx
import { Trans } from '@lingui/macro'

export function StartButton({ onStart }: { onStart: () => void }) {
  return (
    <button aria-label="Start voice capture" onClick={onStart} className="btn btn-primary">
      <Trans>Start</Trans>
    </button>
  )
}
```

## Performance & Scaling Guidelines
- Model selection impacts CPU/GPU usage; prefer smaller models for low-latency.
- Batch audio frames and stream to transcription for responsiveness.
- Persist history asynchronously to avoid UI stalls.

Benchmark Harness (example)
```ts
// docs/examples/bench-transcription.ts
import { performance } from 'node:perf_hooks'
const t0 = performance.now()
// invoke('transcribe_audio', { chunkRef: 'sample' })
const t1 = performance.now()
console.log(`Transcription ms=${t1 - t0}`)
```

## Error Handling & Logging
- Rust: use `log`/`tracing` to record command failures and device errors.
- UI: display non-blocking toasts for recoverable errors; retry strategies for device changes.

Cross-References
- See Functional docs for workflows and validation: [Functional](/handy-main/functional)

## Version Control & Change Logs
- Refer to repository `CHANGELOG.md` and `git log --oneline` summary.

## Troubleshooting & Known Issues
- Mic not available: verify macOS Privacy > Microphone.
- No models: ensure model directory configured; check `models.rs` load paths.

## Testing & QA
- Unit: Zod schema positive/negative tests.
- Integration: Tauri command round-trip with mocked responses.
- E2E: Playwright clicking tray actions via UI proxy.