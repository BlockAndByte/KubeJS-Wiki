---
title: "Define a cube model"
topic_id: core.client.cube-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.cube-model.example1
---

Save this in `kubejs/client_scripts/cube-model.js`. Restart Minecraft.

## Syntax

`model.texture(key, texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'all'` | Key to look up or store. |
| `texture` | `'minecraft:block/stone'` | Resource location of the texture. |

`model.texture(key, texture)` fills the `all` slot of `cube_all` with the stone texture. This writes a model without registering a block.

## Example

```javascript
// Generate client assets at high priority.
ClientEvents.highPriorityAssets(event=>{
	// Pass the model folder, resource ID and model callback.
	event.addModel('block','kubejs:shell',model=>{
		// Use the cube parent with a shared texture.
		model.parent('minecraft:block/cube_all')
		// Assign the stone texture to the all slot.
		model.texture('all','minecraft:block/stone')
	})
})
```

## What it does

The generated block model used the vanilla cube parent and the stone texture on all faces.
