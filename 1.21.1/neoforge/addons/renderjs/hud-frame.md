---
title: "Log the first HUD frame"
topic_id: addon.renderjs.hud-frame
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.hud-frame.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_hud-frame.js`. Restart Minecraft.

## Syntax

`event.post(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `frame => { … }` | Runs after the selected rendering stage. |

`frame.guiGraphics.guiWidth()`

`renderGuiEvent` exposes `post(callback)` for work after the HUD draws. `guiWidth()` reads the scaled width.

## Example

```javascript
// Remember whether this client has already logged the first HUD frame.
let seenHud = false

// Listen for the game overlay to finish drawing.
RenderJSClientEvents.renderGuiEvent(event => {
	// Run the callback after the overlay.
	event.post(frame => {
		if (seenHud || !Client.player) return
		seenHud = true
		console.info('HUD width positive: ' + (frame.guiGraphics.guiWidth() > 0))
	})
})
```

## What it does

The client logged a positive width once when the player’s HUD rendered.
