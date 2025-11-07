# Contributing to AVI

We love pull requests! This document guides you through the process.

## Code of Conduct

Be respectful, inclusive, and constructive. Harassment of any kind will not be tolerated.

## Getting Started

1. Fork the repo and clone your fork.
2. Install the dev environment (see `docs/avi/developer.md`).
3. Create a feature branch: `git checkout -b feat/my-feature`.

## Branch Naming

| Prefix | Use-case |
|--------|----------|
| `feat/` | New feature |
| `fix/` | Bug fix |
| `docs/` | Documentation only |
| `chore/` | Build, deps, tooling |
| `test/` | Test additions/fixes |

## Commit Style

Use [Conventional Commits](https://www.conventionalcommits.org):

```
feat(voice): add noise-suppression toggle
fix(ui): prevent duplicate toasts when offline
docs(readme): update macOS version requirement
```

## Pull Request Checklist

- [ ] Branch is up-to-date with `main`.
- [ ] Lint & typecheck pass (`pnpm lint && pnpm typecheck`).
- [ ] Unit tests added/updated (`pnpm test:unit`).
- [ ] E2E tests pass (`pnpm test:e2e`).
- [ ] Documentation updated (user manual, API, changelog).
- [ ] Commit messages follow convention.
- [ ] PR description explains **why**, not just **what**.

## Testing

- Write at least one positive and one negative unit test per new Zod schema.
- Add Playwright flow for new user-facing features.
- Mock native APIs in unit tests; use real binaries in E2E.

## Rust Guidelines

- Keep `unwrap()` out of production code; use `?` with context.
- Add `#[instrument]` spans for async fns.
- Run `cargo clippy --fix` before push.

## TypeScript Guidelines

- Prefer `type` imports: `import type { Settings }`.
- Use React hooks for side-effects; avoid lifecycle classes.
- Wrap user strings with Lingui macros (`t`, `Trans`).

## Documentation

- Update `docs/avi/user-manual.md` for new UI flows.
- Update `docs/avi/api.md` for new IPC commands/events.
- Add entry to `CHANGELOG.md` under **Unreleased**.

## Release Process

Maintainers handle releases. A release is triggered by pushing a semver tag; CI builds, notarizes, and drafts GitHub release notes.

## Questions?

Open a [Discussion](https://github.com/your-org/avi/discussions) or ask on [Discord](https://discord.gg/avi).