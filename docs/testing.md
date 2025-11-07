---
title: Testing & QA Methodologies
---

# Testing & QA Methodologies

## Strategy
- Unit: validate schemas and pure functions.
- Integration: host <-> UI round-trips (Tauri/Electron).
- E2E: Playwright covering primary workflows.

## Examples (Zod Tests)
```ts
// docs/examples/__tests__/avi-settings.test.ts
// docs/examples/__tests__/handy-main-settings.test.ts
// docs/examples/__tests__/ito-dev-settings.test.ts
// Each contains positive and negative tests using safeParse
```

## CI Expectations
- Lint, typecheck, and build must pass.
- At least one positive/negative test per new API.

### Commands
```bash
# Docs workspace lint/typecheck/build
npm run lint --prefix docs
npm run typecheck --prefix docs
npm run build --prefix docs
```

### E2E (Playwright)
```bash
# Install and run basic e2e (example scaffold)
npm install -D @playwright/test
npx playwright install
```

### Example Payload Tests (AVI)
```ts
// docs/examples/__tests__/avi-api-payloads.test.ts
import { z } from 'zod'
const voiceStartSchema = z.object({ deviceId: z.string().optional() })
const textGenerateSchema = z.object({ prompt: z.string().min(1), context: z.string().optional(), style: z.string().optional(), language: z.string().optional() })

// Positive
if (!voiceStartSchema.safeParse({ deviceId: 'default' }).success) throw new Error('voice start should pass')
if (!textGenerateSchema.safeParse({ prompt: 'Hello world' }).success) throw new Error('text generate should pass')

// Negative
if (voiceStartSchema.safeParse({ deviceId: 123 as any }).success) throw new Error('voice start should fail')
if (textGenerateSchema.safeParse({ prompt: '' }).success) throw new Error('text generate should fail')
```