---
title: "Detect when a HUD layer finishes"
topic_id: addon.renderjs.detect-when-a-hud-layer-finishes
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.detect-when-a-hud-layer-finishes.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_detect-when-a-hud-layer-finishes.js`. Restart Minecraft.

## Syntax

`event.post(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `layer => { … }` | Runs after the selected rendering stage. |

`pre(callback)` runs before the layer. `post(callback)` receives the completed layer.

## Example

```javascript
// Keep the first completed layer from producing repeated log lines.
let loggedLayer = false

// Inspect individual HUD layers while playing.
RenderJSClientEvents.renderGuiEvent(event => {
	// Wait for a completed layer with an active player.
	event.post(layer => {
		if (!String(layer.name).includes(':') || loggedLayer || !event.client.player || !event.guiRenderHelper) return
		loggedLayer = true
		console.info('HUD layer drawn')
	})
})
```

## What it does

A matching layer name appeared before and after drawing. The example logs once.

## Issues

> The dedicated `renderGuiLayerEvent` listener received no calls during the test. This build posts layer callbacks to `renderGuiEvent`. Check for a layer name there to skip whole-HUD callbacks.
