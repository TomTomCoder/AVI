---
title: Troubleshooting & Known Issues
---

# Troubleshooting & Known Issues

## Handy-main
- Microphone permission denied: enable in System Settings > Privacy & Security > Microphone.
- Model load failure: confirm model path and file permissions; check logs in Rust.

Quick Checks (Handy-main)
```bash
# Reset macOS microphone permission for the app (replace bundle id)
tccutil reset Microphone com.example.HandyMain

# View latest app logs (adjust path)
tail -n 200 ~/Library/Logs/Handy-main/app.log
```

Symptoms & Fixes
- No audio waveform: verify input device exists; reselect in settings.
- Settings not applied: validate schema and reparse config.
```ts
import { handySettingsSchema } from '../examples/handy-main-settings-schema'
const validated = handySettingsSchema.parse(userSettings)
```

## ito-dev
- Accessibility permission missing: open System Settings > Accessibility and enable the app.
- Auto-update disabled for local-only builds; reinstall manually to update.

Quick Checks (ito-dev)
```bash
# Reset macOS Accessibility permission
tccutil reset Accessibility com.example.ito-dev

# Run renderer in dev to observe ARIA/keyboard issues
npm run dev --prefix ito-dev
```

Global Key Listener Issues
- Symptom: hotkeys do not trigger.
- Fixes:
  - Confirm Accessibility permission enabled.
  - Verify shortcut string format (e.g., `Ctrl+Shift+I`).
  - Check native logs from `native/global-key-listener`.

Audio Recorder Issues
- Symptom: capture start fails.
- Fixes:
  - Ensure device exists and is selectable.
  - Validate payloads with Zod in renderer/preload.
```ts
import { startAudioSchema } from '../ito-dev/technical'
startAudioSchema.parse({ deviceId: 'Built-in Microphone' })
```

Offline Mode Notes
- Local-only builds: no network calls, updater disabled.
- If optional server is enabled, enforce RBAC in server actions only.

General Tips
- Clear app data caches; restart after changing entitlements.
- Enable verbose logging for reproductions.

Dev Diagnostics
```bash
# Clean temporary app data (adjust paths before executing)
rm -rf ~/Library/Application\ Support/ito-dev/Cache
rm -rf ~/Library/Application\ Support/Handy-main/Cache

# Lint and typecheck docs/examples
npm run lint --prefix docs && npm run typecheck --prefix docs
```

User Feedback & i18n
- Use Lingui macros for messages; provide accessible status/alert roles.
```ts
import { t } from '@lingui/macro'
showToast({ message: t`Microphone permission required`, ariaRole: 'alert' })
```