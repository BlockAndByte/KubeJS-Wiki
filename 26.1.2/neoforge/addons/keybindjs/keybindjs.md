---
title: KeyBindJS
topic_id: addon.keybindjs.overview
kind: addon
addon_id: keybindjs
section: Addons
---

Register shortcuts, look up existing mappings and respond to keyboard or mouse input.

## Dependencies

Use KubeJS with Rhino on Minecraft 26.1.2 NeoForge. The examples use KeyBindJS 2601-1.0.0.

## Before you start

[Register a keyboard shortcut](keybindjs-keyboard.md) in `client_scripts`.

- **Dedicated server.** The server skips the client-only KeyBindJS plugin.
- **Singleplayer.** The integrated server can also read the client’s key mappings.
- **Input events.** Both the U key and the left mouse button triggered first press, press and release callbacks.
- **Lookup.** The jump mapping exists. An unknown name returns `null`. Passing that result to `isDown` returns `false`. The category list includes one entry per mapping, so categories can repeat.

The input check used automated keyboard and mouse input while a game menu was open.

## Guides

<span id="related-guides"></span>[Browse all addons](../index.md)

- [Change a registered key](keybindjs-modify.md)
- [Leave a mouse click available](keybindjs-mouse.md)
- [List key mapping IDs](keybindjs-ids.md)
- [List the available key names](keybindjs-list.md)
- [Look up a key mapping](keybindjs-lookup.md)
- [Register a keyboard shortcut](keybindjs-keyboard.md)
