# Lid Switch - GNOME Shell Extension

Toggle your laptop's lid-close behavior between **suspend** (default) and **do nothing** (stay active with lid closed).

## Quick Settings Tile

A toggle in the system menu (top-right clock area) that lets you switch with one click.

## CLI Companion

The extension includes a CLI script for scripting, keyboard shortcuts, or terminal use:

```bash
lid-switch on      # Lid closed → system stays active
lid-switch off     # Lid closed → system suspends (default)
lid-switch toggle  # Flip between on/off
lid-switch status  # Print current state
```

## How It Works

The extension controls three layers to fully disable lid-close behavior:

| Layer | `on` | `off` |
|-------|------|-------|
| GNOME power settings | `lid-close-ac-action = 'nothing'` | `lid-close-ac-action = 'suspend'` |
| Screen lock | `lock-enabled = false` | `lock-enabled = true` |
| logind | `handle-lid-switch` inhibitor (block) | No inhibitor |

## Installation

### From extensions.gnome.org

1. Visit https://extensions.gnome.org/extension/… (pending publication)
2. Click the toggle to install
3. Click the system menu → toggle "Lid Close"

### CLI Companion

```bash
sudo cp bin/lid-switch /usr/local/bin/
```

### Manual Extension Install

```bash
mkdir -p ~/.local/share/gnome-shell/extensions/lid-switch@dutaahmad
cp extension.js metadata.json ~/.local/share/gnome-shell/extensions/lid-switch@dutaahmad/
# Log out and back in
# Then enable:
gnome-extensions enable lid-switch@dutaahmad
```

## Requirements

- GNOME Shell 50+
- `systemd` (for the CLI's handle-lid-switch inhibitor)

## Development

```bash
gnome-extensions pack . --out-dir=/tmp
gnome-extensions install --force /tmp/lid-switch@dutaahmad.shell-extension.zip
```
