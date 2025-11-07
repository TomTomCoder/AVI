---
title: ito-dev Functional Documentation
---

# ito-dev Functional Documentation

## Feature Specifications & Workflows
- Authentication: Auth0 device-code/browser login; token refresh.
- Audio capture: start/stop mic; device selection; relay to services.
- Tray and shortcuts: quick controls; status indicators.
- Auto-update: check/apply updates; release channel awareness.

Workflow (Auth)
```mermaid
sequenceDiagram
  participant User
  participant Renderer
  participant Main
  User->>Renderer: Click Login
  Renderer->>Main: auth:login
  Main->>Renderer: user session
  Main-->>Main: schedule token refresh
```

## UI/UX Patterns
- Renderer components with accessible forms and keyboard nav.
- Status toasts for updater/auth events.

### Accessibility & i18n
- All user-visible strings must be wrapped with Lingui macros.
- Ensure WCAG 2.1 AA: focus states, ARIA roles, keyboard shortcuts.

Example
```ts
import { t } from '@lingui/macro'

export function LoginButtonLabel() {
  return t`Sign in`
}

export function UpdaterStatusLabel(state: 'idle'|'checking'|'available') {
  if (state === 'available') return t`Update available`
  if (state === 'checking') return t`Checking for updates`
  return t`Up to date`
}
```

## Roles & Permissions
- Roles via Auth0; define app permissions matrix:
  - User: login, capture audio, view updates.
  - Admin: manage server-side features (optional server).

RBAC (optional server-mode)
- Sensitive logic runs in server actions/route handlers only.
- Renderer never receives secrets (tokens/keys); use short-lived tokens.

## Business Logic & Validation Rules
- Login prompt types must be valid (`device`|`browser`).
- Audio device must exist before starting capture.

Validation (Zod)
```ts
import { z } from 'zod'
export const loginSchema = z.object({ mode: z.enum(['device','browser']) })
export const startAudioSchema = z.object({ deviceId: z.string().min(1) })
```

## Input/Output Requirements
- Input: microphone frames; auth credentials.
- Output: logs, UI state changes; service requests (optional server).

## Integrations
- Auth0, native Rust crates, optional gRPC backend.

Cross-References
- Technical IPC/API details: [Technical › API Specifications](/ito-dev/technical#api-specifications)
- Settings schema: [Examples › ito-dev settings schema](/examples/ito-dev-settings-schema.ts)