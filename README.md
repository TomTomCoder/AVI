# AVI (Audio-Voice-Intelligence)

Local-first desktop app that turns your voice into text and your ideas into content—offline, private, and blazingly fast.

## Overview

AVI combines on-device speech recognition (Parakeet) and a small language model (Gemma) to deliver:

- **Voice Typing** – real-time transcription in any macOS app  
- **Vibe Typing** – context-aware next-word suggestions  
- **Prompt-to-Content** – generate paragraphs or code from a short prompt  
- **100 % Offline** – zero network calls, zero cloud tokens  
- **Native Performance** – < 800 ms end-to-end on Apple Silicon  

Built with Tauri (Rust) + React (TypeScript) and ships as a single ~200 MB universal binary.

## Quick Start

### Install

```bash
# macOS (universal dmg)
curl -L -o AVI.dmg https://github.com/your-org/avi/releases/latest/download/AVI.dmg
hdiutil attach AVI.dmg && cp -r /Volumes/AVI/AVI.app /Applications
```

### First Run

1. Launch **AVI.app**.
2. Grant **Microphone** and **Accessibility** permissions when prompted.
3. Pick a **push-to-talk** shortcut (default: `Fn` twice).
4. Start speaking in any text field—transcripts appear instantly.

### Configure

AVI keeps settings in `~/Library/Application Support/avi/settings.json`:

```json
{
  "language": "en",
  "pushToTalkKey": "fn",
  "model": {
    "parakeetVariant": "base",
    "gemmaVariant": "2b",
    "quantization": "int8"
  },
  "vibe": {
    "sensitivity": 0.5,
    "frequency": 3
  }
}
```

Edit via **Settings** → **Advanced** or modify the file directly (restart required).

## Usage Examples

### Voice Typing

1. Place cursor in any app (Slack, VS Code, Notes…).
2. Hold `Fn` → speak → release. Text is inserted at caret.

### Vibe Typing

1. Enable in **Settings** → **Vibe Typing**.
2. Type a few words → hit `Tab` to accept the ghost suggestion.

### Prompt-to-Content

1. Open the **Prompt Bar** (`Cmd+Shift+P`).
2. Type *“write a friendly email declining the meeting”* → `Enter`.
3. Generated text is copied to clipboard; paste anywhere.

## Developer Setup

```bash
git clone https://github.com/your-org/avi.git
cd avi
brew install node rustup
rustup-init -y
npm install
npm run tauri dev   # live dev with hot-reload
```

See [docs/avi/developer.md](docs/avi/developer.md) for full build & test instructions.

## Contributing

We welcome issues, feature requests, and PRs. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT – see [LICENSE](LICENSE) for details. Commercial redistribution is allowed; attribution required.

## Security

Report vulnerabilities to security@avi.app – see [SECURITY.md](SECURITY.md) for our policy.