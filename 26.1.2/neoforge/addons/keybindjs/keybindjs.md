---
title: KeyBindJS
topic_id: addon.keybindjs.overview
kind: addon
addon_id: keybindjs
folders:
  - client_scripts
section: Addons
---

Installed version `2601-1.0.0` on Minecraft 26.1.2 NeoForge.

[Register a keyboard shortcut](keybindjs-keyboard.md) in `client_scripts`.

- **Dedicated server.** The server skips the client-only KeyBindJS plugin.
- **Singleplayer.** The integrated server can also read the client’s key mappings.
- **Input events.** Both the U key and the left mouse button triggered first press, press and release callbacks.
- **Lookup.** The jump mapping exists. An unknown name returns `null`. Passing that result to `isDown` returns `false`. The category list includes one entry per mapping, so categories can repeat.

The input check used automated keyboard and mouse input while a game menu was open.

[Source repository](https://github.com/yiran1457/KeyBindJS) · [All addons](../index.md)
