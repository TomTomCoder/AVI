# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

Please email security reports to **security@avi.app** with:
- Version number (from `AVI ▸ About`).
- Steps to reproduce.
- Proof-of-concept or crash logs.
- Suggested fix (optional).

We will acknowledge receipt within 24 h and aim to ship a patch within 30 days.

## Scope

- AVI desktop application (macOS).
- IPC API exposed to renderer.
- Model download & integrity checks.
- Update mechanism & code-signing.

## Out-of-Scope

- Third-party models (Parakeet, Gemma) – report upstream.
- OS-level sandbox escapes – report to Apple.

## Secure Development Practices

- All code changes require PR + review.
- CI runs `cargo audit` and `pnpm audit` on every build.
- Binaries are code-signed and notarized by Apple.
- Model checksums are pinned in `src-tauri/resources/checksums.sha256`.

## Hall of Fame

We publicly thank responsible disclosures (with permission).

## PGP Key (optional)

```
-----BEGIN PGP PUBLIC KEY BLOCK-----
…
-----END PGP PUBLIC KEY BLOCK-----
```

Use this key to encrypt sensitive attachments.