---
title: "Check the HUD callback order"
topic_id: addon.renderjs.check-the-hud-callback-order
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.check-the-hud-callback-order.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_check-the-hud-callback-order.js`. Restart Minecraft.

## Syntax

`event.pre(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `frame => { … }` | Runs before the selected rendering stage. |

`event.post(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `frame => { … }` | Runs after the selected rendering stage. |

`pre(callback)` runs before the HUD draws and `post(callback)` runs afterward. The flags keep these per-frame events from filling the log.

## Example

```javascript
// Log one pair of HUD callbacks after entering a world.
let beforeHud = false
let afterHud = false

// Observe the two stages of a HUD draw.
RenderJSClientEvents.renderGuiEvent(event => {
	// Record the first frame with a player and a drawing helper.
	event.pre(frame => {
		if (!beforeHud && event.client.player && event.guiRenderHelper) {
			beforeHud = true
			console.info('Before HUD')
		}
	})
	// Log once after drawing has finished.
	event.post(frame => {
		if (beforeHud && !afterHud) {
			afterHud = true
			console.info('After HUD')
		}
	})
})
```

## What it does

The log showed Before HUD and then After HUD once each while the player was in the world.
