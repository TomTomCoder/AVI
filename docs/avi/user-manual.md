# AVI User Manual

## Getting Started

### 1. Install
Download the latest `.dmg` from [Releases](https://github.com/your-org/avi/releases), mount, and drag **AVI.app** to Applications.

### 2. Grant Permissions
On first launch macOS will ask for:
- **Microphone** – needed to hear your voice
- **Accessibility** – needed to insert text into other apps
Click **Open System Settings** → toggle both for AVI.

### 3. Quick Tour

![Screenshot placeholder – main window](https://via.placeholder.com/800x500?text=AVI+Main+Window)

1. **Mic icon** – turns red while recording
2. **Shortcut box** – change push-to-talk key
3. **Language menu** – pick ASR language
4. **Settings gear** – open advanced pane

## Everyday Use

### Voice Typing
1. Click in any text field (Slack, Mail, VS Code…).
2. Hold your chosen shortcut (default `Fn` twice).
3. Speak clearly; release when done.
4. Text appears instantly at the cursor.

Tips
- Short phrases (< 15 s) work best.\- Pause slightly before and after punctuation (“…meeting question mark” → “?”).
- Say **“new line”** to insert a line break.

### Vibe Typing (Ghost Suggestions)
1. Enable **Vibe Typing** in Settings.
2. Type a few words.
3. Pale grey text appears ahead of the cursor.
4. Press `Tab` to accept, `Esc` to ignore.

### Prompt Bar
1. Press `Cmd+Shift+P` (or click the sparkle icon).
2. Type a prompt: *“write a polite rejection email”*.
3. Hit `Enter`; AVI generates text offline.
4. The result is copied to clipboard—paste anywhere.

## Settings Explained

| Setting | Values | Purpose |
|---------|--------|---------|
| Push-to-talk key | Any key or combo | Trigger voice capture |
| Model variant | base / large / distilled | Accuracy vs. speed |
| Quantization | int8 / int4 / none | Memory vs. quality |
| GPU | on / off | Use Metal if available |
| Vibe sensitivity | 0–1 | How often suggestions appear |
| Dark mode | on / off | UI theme |

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Fn Fn` (default) | Start/stop voice typing |
| `Tab` | Accept vibe suggestion |
| `Esc` | Cancel vibe suggestion |
| `Cmd + Shift + P` | Open Prompt Bar |
| `Cmd + ,` | Open Settings |

## Troubleshooting

### No microphone input
- macOS **System Settings → Privacy & Security → Microphone** – ensure AVI is checked.\- Quit and restart AVI after changing permissions.

### Text not inserting
- macOS **System Settings → Privacy & Security → Accessibility** – ensure AVI is checked.
- Try a different shortcut—some global hotkeys conflict.

### Slow or inaccurate transcription
- Switch to **base** model for speed.
- Reduce background noise or use headset mic.
- Check **Activity Monitor** – if memory > 2 GB, restart app.

### App will not launch
- macOS GateKeeper: **System Settings → Privacy & Security** → click **Open Anyway**.
- Ensure macOS 12+ and 4 GB free RAM.

### Generated text sounds robotic
- Increase **temperature** in Advanced → Text → Creativity (0.8–1.0).
- Use larger **gemmaVariant** (7b) if RAM permits.

## Import / Export

**Settings** – File → Export Config → `avi-config.json`.  
**History** – File → Export History → `avi-history.json`.  
Drag files back into Settings pane to restore.

## Uninstall

1. Quit AVI.
2. Delete **AVI.app** from Applications.
3. Remove data folder if desired:
   ```bash
   rm -rf ~/Library/Application\ Support/avi
   ```

## Getting Help

- **In-app**: Help → Send Feedback (creates GitHub issue).
- **Email**: support@avi.app
- **Discord**: [invite link](https://discord.gg/avi)