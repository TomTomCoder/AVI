---
title: ito-dev Technical Documentation
---

# ito-dev Technical Documentation

## System Architecture

```mermaid
flowchart LR
  Renderer[React Renderer] -- IPC via Preload --> Main[Electron Main]
  Main --> Tray[Tray]
  Main --> GK[Global Key Listener (Rust)]
  Main --> AR[Audio Recorder (Rust)]
  Main --> AU[AutoUpdater (disabled local-only)]
```

Component Relationships
- `lib/main/main.ts`: bootstraps environment, store, key listener, voice input, tray, updater (disabled local-only).
- `lib/preload/*`: defines safe IPC channels.
- `native/*`: Rust crates for global keys/audio/selected text.
// Removed optional server; operates fully offline.

## API Specifications

IPC Channels (examples; verify in `lib/preload` and `lib/protocol`)
- `audio:start` → Start mic capture
  - Request: `{ deviceId?: string }`
  - Response: `{ started: true }` (200)
- `audio:stop` → Stop capture
  - Response: `{ stopped: true }`
- `tray:update` → Update tray state/menu
  - Response: `{ ok: true }`
- `updater:check` → Auto-update disabled in local-only builds
  - Response: `{ available: false }`

External Server
- None; operates entirely offline.

Validation (Zod)
```ts
// features/common/zod/ipc-payloads.ts
import { z } from 'zod'

export const startAudioSchema = z.object({ deviceId: z.string().optional() })
```

Settings Validation (Zod)
```ts
// docs/examples/ito-dev-settings-schema.ts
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

// Example usage
export function parseItoSettings(input: unknown) {
  return itoDevSettingsSchema.parse(input)
}
```

Status Codes
- Success: 200
- Validation error: 422
- Internal: 500

## Database Schema & Data Models
- Local config/store files managed in main/renderer.
- No external database; all data stored locally.

## Deployment Instructions

Environment Setup
- macOS, Node.js 18+ (`brew install node`), Rust for native crates (`brew install rustup`).

Commands
```bash
cd ito-dev
npm install
npm run dev
npm run build
```

Configuration
- `electron.vite.config.ts`: build/entry settings.
- `electron-builder.config.js`: packaging; auto-update disabled for local builds.

## Security Considerations & Authentication
- Preload isolates IPC; never expose Node primitives to renderer.
- Local-only: no authentication or tokens; all features are offline.
- Native modules require macOS permissions and codesigning.
- Remote telemetry disabled; logs remain local.

## Performance & Scaling Guidelines
- Keep IPC payloads small; stream audio from native module efficiently.
- Auto-updater disabled; no network calls.
- Desktop single-user; no server scaling.

## Error Handling & Logging
- Local structured logs in renderer/main.
- Structured logs for audio services and general app lifecycle.

Cross-References
- Functional workflows and roles: [Functional](/ito-dev/functional)
- Settings schema and tests: [Examples › ito-dev settings schema](/examples/ito-dev-settings-schema.ts) and [Tests](/examples/__tests__/ito-dev-settings.test.ts)

## Version Control & Change Logs
- Use `git log --oneline` and release notes; `dev-app-update.yml` for channels.

## Troubleshooting & Known Issues
- Accessibility permission required for global key listener on macOS.
- Auto-update disabled; manual reinstall required for updates.

## Testing & QA
- Unit: IPC payload Zod tests.
- Integration: preload channel contracts with mocked main handlers.
- E2E: Playwright flows (tray interaction, update banner visibility).

## Accessibility & i18n
- All user-visible strings must use Lingui macros (Renderer).
- Ensure keyboard operability and focus states meet WCAG 2.1 AA.

Example (Renderer toast)
```ts
import { t } from '@lingui/macro'

export function onAudioStarted() {
  const message = t`Microphone capture started`
  // showToast enforces ARIA live region and role="status"
  showToast({ message, ariaRole: 'status' })
}

export function onAudioError(err: Error) {
  const message = t`Failed to start microphone: ${err.message}`
  showToast({ message, ariaRole: 'alert' })
}
```

Optional server-mode security (if enabled)
- Enforce RBAC on server actions only; do not expose secrets in renderer.