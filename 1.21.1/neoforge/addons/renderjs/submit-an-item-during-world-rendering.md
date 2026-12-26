---
title: "Submit an item during world rendering"
topic_id: addon.renderjs.submit-an-item-during-world-rendering
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.submit-an-item-during-world-rendering.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_submit-an-item-during-world-rendering.js`. Restart Minecraft.

## Syntax

`helper.renderItem(stack, mode, light, overlay, pose, buffers, level, seed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:apple')` | Item stack to use. |
| `mode` | `'fixed'` | Display context used to orient the item. |
| `light` | `light` | Packed light value used for shading. |
| `overlay` | `655360` | Overlay coordinates applied to the rendered item. |
| `pose` | `pose` | Current transformations used to position the model. |
| `buffers` | `buffers` | Buffers that receive the model geometry. |
| `level` | `event.client.level` | World where the operation takes place. |
| `seed` | `0` | Initial seed for the random sequence. |

`renderItem(stack, mode, light, overlay, pose, buffers, level, seed)` sends an item to the renderer. `fixed` selects the fixed display transform.

## Example

```javascript
// Submit an item once to check the level drawing helper.
let submitted = false

// Wait for a render stage with a player.
RenderJSClientEvents.renderLevelStageEvent(event => {
	if (submitted || !event.client.player) return
	submitted = true
	// Get the drawing helper for this world.
	const helper = event.levelRenderHelper
	// Combine full block light and sky light.
	const light = helper.packLight(15, 15)
	// Use the client’s active buffer source.
	const buffers = event.client.renderBuffers().bufferSource()
	// Use the current pose without changing later draws.
	const pose = event.poseStack
	pose.pushPose()
	try {
		// Supply the item, display mode, light, overlay, pose, buffers, level and model seed.
		helper.renderItem(Item.of('minecraft:apple'), 'fixed', light, 655360, pose, buffers, event.client.level, 0)
		console.info('Apple submitted')
	} finally {
		pose.popPose()
	}
})
```

## What it does

The client finished the item call and also submitted a stone block in a separate check. This one-frame test does not position a persistent object or verify its appearance.
