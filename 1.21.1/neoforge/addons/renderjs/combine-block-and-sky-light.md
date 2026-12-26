---
title: "Combine block and sky light"
topic_id: addon.renderjs.combine-block-and-sky-light
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.combine-block-and-sky-light.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_combine-block-and-sky-light.js`. Restart Minecraft.

## Syntax

`packLight(blockLight, skyLight)` combines two light levels into a single rendering value.

## Example

```javascript
// Log the combined light value once per script load.
let loggedLight = false

// Read the helper during a world render stage.
RenderJSClientEvents.renderLevelStageEvent(event => {
	if (loggedLight || !event.client.player) return
	loggedLight = true
	// Supply block light first and sky light second.
	const light = event.levelRenderHelper.packLight(15, 15)
	console.info('Full light: ' + light)
})
```

## What it does

At level 15, block light alone produced 240 and sky light alone produced 15728640. Both together produced 15728880. This calculation does not change lighting in the world.
