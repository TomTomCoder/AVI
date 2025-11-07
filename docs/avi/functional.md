---
title: AVI Functional Documentation
---

# AVI Functional Documentation

## Features
- Voice Capture (mic) and Parakeet ASR/TTS — offline.
- Text Generation with Gemma — offline inference.
- Vibe Typing — keystroke rhythm suggestions.
- Settings Management — local-only, validated via Zod.
- History — local transcript and generations.

## User Roles
- Local User — single-user desktop; no accounts.
- Admin (future/server) — optional role for teams; disabled by default.

## Workflows
- Voice → Transcript
  - Start capture → stream audio → ASR → display transcript.
- Prompt → Generate
  - Provide prompt/context → run Gemma → present suggestions/results.
- Vibe Typing
  - Enable in settings → suggest next tokens inline.
- Settings & History
  - Update preferences → persist to `settings.json` → load on startup.

## Acceptance Criteria (Examples)
- Given microphone permission, when user clicks Start, then recording indicator appears and transcripts update in real-time.
- Given invalid settings payload, when Save is clicked, then validation error is shown and settings are not persisted.

## UI & Accessibility (WCAG 2.1 AA)
- Keyboard navigable controls; ARIA labels; high contrast.
- i18n via Lingui macros (`Trans`, `t`).

Example Component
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

Cross-References
- Technical: [Technical](/avi/technical)
- API Spec: [API](/avi/api)

## Requirements Gathering
- Interviews: capture user goals for offline voice and text generation.
- Requirements: local-only operation, fast ASR, responsive suggestions, accessible UI.
- Constraints: no network by default; model size budget; memory footprint limits.

## User Stories
- As a user, I want to start/stop mic capture and see live transcripts.
- As a user, I want offline suggestions while typing to speed up writing.
- As a user, I want to change settings and have them validated and persisted.

## Validation Contracts (Zod)
```ts
import { settingsSchema } from '../examples/avi-settings-schema'
settingsSchema.parse({ language: 'en', darkMode: false, model: { parakeetVariant: 'base', gemmaVariant: '2b', quantization: 'int8', useGpu: true }, vibe: { sensitivity: 0.5, frequency: 3, languages: ['en'] }, networkEnabled: false })
```

## Non-Functional Requirements
- Performance: p95 ASR ≤ 800ms; p95 generation ≤ 1.5s.
- Accessibility: WCAG 2.1 AA; keyboard-only flows; ARIA live regions.
- Privacy: all data local; no telemetry.