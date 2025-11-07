# AVI Developer Guide

## Environment Setup (macOS)

```bash
# 1. System deps
brew install node@20 rustup git-lfs

# 2. Rust toolchain
rustup-init -y
source ~/.cargo/env
rustup target add aarch64-apple-darwin x86_64-apple-darwin

# 3. Node
node -v  # ≥ 20
npm install -g pnpm       # faster linker

# 4. Clone & install
git clone https://github.com/your-org/avi.git
cd avi
pnpm install
```

## Project Structure

```
avi/
├── src/                    # React renderer (TypeScript)
├── src-tauri/              # Rust host + native modules
├── docs/                   # VitePress documentation
├── scripts/                # Build & release helpers
└── tests/                  # Playwright E2E
```

## Development Workflow

```bash
# Terminal 1 – Rust host with hot-reload
pnpm tauri dev

# Terminal 2 – optional: typecheck watch
pnpm typecheck:watch

# Terminal 3 – optional: lint watch
pnpm lint:watch
```

Tauri opens the dev window automatically.  
Renderer runs on `http://localhost:1420` proxied through Rust.

## Key Scripts

| Script | Purpose |
|--------|---------|
| `pnpm tauri dev` | Start host + renderer dev |
| `pnpm tauri build` | Create release binary |
| `pnpm lint` | ESLint + prettier |
| `pnpm typecheck` | tsc –noEmit |
| `pnpm test:unit` | vitest |
| `pnpm test:e2e` | Playwright headless |
| `pnpm docs:dev` | VitePress docs |

## Model Assets

Pre-trained weights are **not** in Git.  
CI downloads them at build time:

```bash
# Manual download (if CI skipped)
./scripts/fetch-models.sh base int8   # ~120 MB
./scripts/fetch-models.sh 2b int8     # ~3 GB
```

Assets land in `src-tauri/resources/models/` and are embedded in the binary.

## Build & Package

```bash
# Universal macOS binary (aarch64 + x86_64)
pnpm tauri build

# Output
open src-tauri/target/release/bundle/dmg/*.dmg
```

The DMG is code-signed and notarized if `APPLE_*` secrets are present in CI.

## Testing

### Unit (Vitest)
```bash
pnpm test:unit
```
Covers Zod schemas, pure utils, React hooks.

### Integration (Tauri + Rust)
```bash
cd src-tauri && cargo test
```
Tests voice capture, model loading, IPC round-trips.

### E2E (Playwright)
```bash
pnpm test:e2e
```
Fixtures spin up a signed `.app` and automate shortcuts, permission prompts, transcription.

## CI / CD

GitHub Actions:
- `lint.yml` – lint, typecheck, unit tests on PR
- `build.yml` – build universal binary on `main` tag
- `release.yml` – notarize, create GitHub release with DMG

## Release Checklist

1. Bump version in `src-tauri/Cargo.toml` and `package.json`.
2. `pnpm changelogen --output CHANGELOG.md`
3. Commit `chore: release v0.x.x`
4. Push tag `git tag v0.x.x && git push origin v0.x.x`
5. CI builds & drafts release – approve.

## Debugging

### Rust
```bash
RUST_LOG=debug pnpm tauri dev
```

### Renderer
Open Web Inspector inside the app: `Cmd+Option+I` (enabled in dev).

### Native Crashes
```bash
# Symbolicated crash report
./scripts/symbolicate.sh ~/Library/Logs/DiagnosticReports/AVI_*.ips
```

## Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for coding standards, branch naming, and PR template.