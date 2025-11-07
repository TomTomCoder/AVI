---
title: AVI Technical Documentation
---

# AVI Technical Documentation

## System Architecture (Local-Only)

```mermaid
flowchart LR
  UI[Renderer (React/TS)] -- invoke/listen --> Host[Tauri/Electron]
  Host --> VP[Voice Pipeline]
  VP --> Parakeet[Parakeet (ASR/TTS)]
  Host --> TG[Text Generation]
  TG --> Gemma[Gemma (LLM)]
  Host --> VT[Vibe Typing]
  Host --> Store[Settings & History (local files)]
  Host --> Cache[Model Cache]
  Host --> GPU[GPU Accel]
```

Local-Only Principles
- Operates fully offline: no cloud APIs, no OAuth/Auth0.
- All data stored locally (`settings.json`, `history.json`, `cache/index.json`).
- Optional server features are deferred and sandboxed; disabled by default.

## Technology Stack
- Desktop Host: Tauri (Rust) or Electron (JS) — abstract platform adapters.
- Frontend: React + TypeScript, Lingui macros (`t`, `Trans`), Tailwind.
- Validation: Zod for all external inputs (IPC, files).
- Testing: Playwright E2E; unit/integration via Vitest.

## IPC/API Specifications
- Commands
  - `voice:start({ deviceId?: string })` → 200 `{ started: true }`, 422, 500
  - `voice:stop()` → 200 `{ stopped: true }`
  - `voice:synthesize({ text, voiceId?: string })` → 200 `{ audioRef, sampleRate }`
  - `text:generate({ prompt, context, style, language })` → 200 `{ text, tokens, latencyMs }`
  - `vibe:enable({ sensitivity, frequency })` → 200 `{ enabled: true }`
  - `settings:update(Settings)` → 200 `{ ok: true }`
- Events: `voice:transcript`, `text:suggestion`, `models:loaded`, `settings:updated`
- Status Codes: 200 OK, 404 Not Found, 422 Unprocessable, 500 Internal

Zod Validation Example
```ts
import { settingsSchema } from '../examples/avi-settings-schema'
export type Settings = import('../examples/avi-settings-schema').Settings
```

## Storage & Data Flow
- Files: `settings.json`, `history.json`, `cache/index.json` with journaling and backups.
- Model artifacts cached locally; quantized variants preferred for CPU.

## Security & Permissions
- No secrets in client; no remote telemetry.
- Request OS permissions (microphone, accessibility) only when needed.
- IPC allowlist; input/output validation via Zod.

## Performance Targets
- p95 ASR latency ≤ 800ms (short utterances).
- p95 generation ≤ 1.5s (short prompts) on typical hardware.
- Use streaming and quantization; prefer GPU when available.

## Logging & Monitoring (Local)
- Structured logs for voice/text/models; rotate files.
- Optional perf probes; no remote reporting by default.

## Deployment (Local-Only)
- macOS signing/notarization; Linux packages in future.
- Auto-update disabled; manual installers provided.

## Accessibility & i18n
- WCAG 2.1 AA compliance; keyboard navigation.
- Wrap user strings with Lingui `Trans`/`t`.

Cross-References
- Functional: [Functional](/avi/functional)
- API Spec: [API](/avi/api)

## Dev Environment & CI
- macOS setup: `brew install node rustup` (if using Tauri)
- Install & develop:
```bash
npm install
npm run dev
npm run build
```
- CI checks:
```bash
npm run lint
npm run typecheck
npm run build
```
- E2E scaffold (Playwright):
```bash
npm install -D @playwright/test
npx playwright install
```

## Optional Auth & RBAC (Server-mode)
- Default is offline; if server-mode is enabled:
  - Enforce RBAC on server actions/route handlers.
  - Never expose secrets to renderer; use short-lived tokens.
  - Apply RLS at the database layer for multi-tenant data separation.

## Deploy Prep & Rollback
- Packaging/signing for macOS; notarization required.
- Maintain changelog; include rollback strategy to prior installer.