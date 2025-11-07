# Changelog

All notable changes to AVI are documented here using [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) conventions.

## [Unreleased]

### Added
- Initial public alpha.

### Changed
- N/A

### Deprecated
- N/A

### Removed
- N/A

### Fixed
- N/A

### Security
- N/A

---

## [0.1.0] – 2025-07-01

### Added
- Voice typing with Parakeet ASR (base model, int8).
- Vibe typing next-word suggestions via Gemma 2b.
- Prompt bar for quick content generation.
- Local settings & history (JSON files).
- macOS universal binary (aarch64 + x86_64).
- Signed & notarized DMG distribution.
- VitePress documentation site.

### Security
- Microphone & accessibility permission gating.
- IPC allow-list; no remote calls.
- Model artifacts code-signed.

[Unreleased]: https://github.com/your-org/avi/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/your-org/avi/releases/tag/v0.1.0