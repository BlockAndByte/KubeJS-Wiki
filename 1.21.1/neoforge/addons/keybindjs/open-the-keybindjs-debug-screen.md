---
title: "Open the KeyBindJS debug screen"
topic_id: addon.keybindjs.open-the-keybindjs-debug-screen
kind: guide
addon_id: keybindjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.keybindjs.open-the-keybindjs-debug-screen.example1
---

Requires [KeyBindJS 2101-1.0.1](overview.md).

Save this in `kubejs/client_scripts/keybindjs_open-the-keybindjs-debug-screen.js`. Restart Minecraft.

## Syntax

`KeyBindUtil.openKubeJSDebugScreen()`

`openKubeJSDebugScreen()` opens the debug screen on the client. The flag stops the script from reopening it every tick.

## Example

```javascript
// Open the KeyBindJS debug screen once after joining a world.
let openedDebug = false

// Wait until the player is present and there is no other screen.
ClientEvents.tick(event => {
	if (openedDebug || !Client.player || Client.screen) return
	openedDebug = true
	KeyBindUtil.openKubeJSDebugScreen()
})
```

## What it does

The active screen changed to the KeyBindJS debug screen once. The test closed it and checked that it stayed closed.
