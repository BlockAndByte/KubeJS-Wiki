---
title: Read the camera position
topic_id: addon.renderjs.renderjs-camera
kind: guide
addon_id: renderjs
folders:
  - client_scripts
examples:
  - addon.renderjs.renderjs-camera.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Get the camera position during level rendering.

## Syntax

`RenderJSEvents.onLevelRender(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `RenderJSEvents.onLevelRender` fires. |

Read `event.cameraPosition` during `RenderJSEvents.onLevelRender`. Compare the position with `event.camera.pos` on the same frame.

## Example

```javascript
// Limit logging to one frame after the player joins.
let cameraChecked = false

// Get the camera position during level rendering.
RenderJSEvents.onLevelRender(event => {
	if (cameraChecked || !Client.player) return
	cameraChecked = true
	// Read the position and compare it with the camera state.
	const position = event.cameraPosition
	console.info('Camera position matches ' + position.equals(event.camera.pos))
})
```

## What it does

The helper returned the same position as the current camera state. In a separate level render check, calling `transformerCamera` and `transformerToBlockPose` before `renderSingleBlock` drew a diamond block four blocks south of the player and one block up. The server still reported air at that position.
