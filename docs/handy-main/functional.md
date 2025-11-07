---
title: Handy-main Functional Documentation
---

# Handy-main Functional Documentation

## Feature Specifications & Workflows
- Push-to-talk: user holds shortcut to capture, release to transcribe.
- Model management: select/load/unload models; auto-unload after timeout.
- History: view, copy, clear past transcriptions.
- Settings: language, output device, start hidden, debug paths.

Workflow (PTT)
```mermaid
sequenceDiagram
  participant User
  participant UI
  participant Tauri
  User->>UI: Hold PTT
  UI->>Tauri: start_recording()
  User->>UI: Release PTT
  UI->>Tauri: stop_recording()
  Tauri->>UI: transcription:completed(text)
```

## UI/UX Patterns
- Tray-centric; minimal window footprint.
- Accessible labels and keyboard navigation across settings.

### Accessibility & i18n
- Comply with WCAG 2.1 AA: focus order, ARIA labels, contrast.
- Wrap user-visible strings with Lingui macros `Trans`/`t`.

Example
```tsx
import { Trans, t } from '@lingui/macro'

export function TrayStartItem({ onClick }: { onClick: () => void }) {
  return (
    <button aria-label={t`Start voice capture`} onClick={onClick}>
      <Trans>Start</Trans>
    </button>
  )
}
```

## Roles & Permissions
- Single local user; no multi-tenant roles.

## Business Logic & Validation Rules
- Language must be ISO code (2–8 chars).
- Model unload timeout 0–3,600,000 ms.
- Push-to-talk key must be set before capture.

Zod Validation
```ts
import { handySettingsSchema } from '../examples/handy-main-settings-schema'

// Validate settings before persisting or invoking host commands
handySettingsSchema.parse({
  language: 'en', pushToTalkKey: 'Fn', startHidden: false,
  outputDeviceId: 'default', modelId: 'tiny', modelUnloadTimeoutMs: 1000,
})
```

## Input/Output Requirements
- Input: audio frames from selected microphone.
- Output: plain text transcript; optional language/confidence metadata.

## Integrations
- OS mic and device selection; system clipboard/paste methods.
- Optional server features are disabled by default; if enabled, enforce RBAC.

Cross-References
- Technical APIs: [Technical › API Specifications](/handy-main/technical#api-specifications)
 - Accessibility & i18n: see [Technical](/handy-main/technical#accessibility-i18n)