# AVI Architecture

```mermaid
flowchart TD
  subgraph Host
    R[Rust Tauri Host]
    V[Voice Service<br>Parakeet]
    T[Text Service<br>Gemma]
    S[Storage Service]
  end
  subgraph Renderer
    UI[React UI]
    IC[IPC Client]
  end
  subgraph OS
    Mic[(Microphone)]
    Kb[(Keyboard)]
    FS[(File System)]
  end

  UI <--> IC
  IC <--> R
  R <--> V
  R <--> T
  R <--> S
  V <--> Mic
  T <--> FS
  S <--> FS
```

## Component Responsibilities

| Component | Tech | Role |
|-----------|------|------|
| **Rust Tauri Host** | Rust | Bootstraps window, manages IPC allow-list, coordinates services, enforces permissions. |
| **Voice Service** | Rust + Parakeet | Captures mic audio, streams to ASR, emits transcripts, handles TTS. |
| **Text Service** | Rust + Gemma | Loads quantized LLM, runs generation, returns suggestions or full paragraphs. |
| **Storage Service** | Rust | Reads/writes JSON files (settings, history, cache) with atomic rename & backups. |
| **React UI** | TypeScript + React | Renders settings, history, prompt bar; binds keyboard shortcuts; shows toasts. |
| **IPC Client** | @tauri-apps/api | Typed wrappers around `invoke` and `listen`; validates with Zod. |

## Data Flow

1. **Voice Typing**  
   Mic → Voice Service → transcript event → UI → insert at caret.

2. **Vibe Typing**  
   Keystroke → context buffer → Text Service → suggestion event → ghost text → Tab accepts.

3. **Prompt-to-Content**  
   Prompt bar → Text Service → full text → clipboard toast → user pastes.

4. **Settings**  
   UI → IPC → Storage Service → atomic write → `settings:updated` event → UI re-renders.

## File Layout

```
avi/
├── src-tauri/
│   ├── src/
│   │   ├── main.rs         # bootstrap, window, IPC router
│   │   ├── voice.rs        # Parakeet wrapper, audio capture
│   │   ├── text.rs         # Gemma wrapper, generation
│   │   ├── storage.rs      # JSON file CRUD with backups
│   │   └── ipc.rs          # command/event map, Zod validation
│   └── tauri.conf.json     # permissions, bundle, icon
├── src/
│   ├── App.tsx             # router, theme, providers
│   ├── components/
│   │   ├── VoiceWidget.tsx
│   │   ├── PromptBar.tsx
│   │   └── SettingsPane.tsx
│   ├── hooks/
│   │   ├── useVoice.ts     # IPC wrappers, optimistic UI
│   │   └── useModels.ts    # load/unload, progress
│   └── lib/
│       └── ipc.ts          # typed invoke & listen
└── docs/examples/
    ├── avi-settings-schema.ts
    └── __tests__/
```

## Security Boundaries

- **Preload Script** – only whitelisted IPC exposed to renderer.  
- **File System** – host accesses user data dir; renderer cannot escape.  
- **Model Assets** – read-only, code-signed, checked at startup.  
- **Network** – disabled (`networkEnabled: false` by default); no telemetry.

## Performance Budgets

| Metric | Target |
|--------|--------|
| Cold start → first transcript | < 2 s |
| p95 ASR latency (short utterance) | ≤ 800 ms |
| p95 generation latency (128 tokens) | ≤ 1.5 s |
| Memory footprint (base models) | ≤ 1.2 GB |
| Installer size (dmg) | ≤ 250 MB |

## Extensibility Points

- **Models** – drop-in GGUF files in `~/Library/Application Support/avi/models/`; scanned at boot.  
- **Themes** – CSS custom properties in `src/styles/theme.css`.  
- **Languages** – add Lingui PO files under `src/locales/`.  
- **Plugins** – future: dynamic Rust dylib loaded by host (sandboxed).

## Failure Modes

| Failure | Detection | Mitigation |
|---------|-----------|------------|
| Mic permission denied | OS prompt rejected | Toast + link to Settings |
| Model file corrupted | SHA-256 mismatch | Auto-re-download from release |
| Generation OOM | allocator error | Fall back to smaller quantized variant |
| Disk full | write error | Rotate & compress logs; notify user |
| IPC timeout | 5 s no response | Restart host process; preserve UI state |
## Sequence: Prompt to Generation

```mermaid
sequenceDiagram
  participant User
  participant UI as React UI
  participant IPC as IPC Client
  participant Host as Tauri Host
  participant Text as Text Service (Gemma)
  User->>UI: Enter prompt
  UI->>IPC: invoke text:generate
  IPC->>Host: { prompt, context, style, language }
  Host->>Text: generate(prompt, context)
  Text-->>Host: { text, tokens, latencyMs }
  Host-->>IPC: response
  IPC-->>UI: show suggestion/result
```