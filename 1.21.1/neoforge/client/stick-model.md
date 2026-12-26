---
title: "Change an item model"
topic_id: core.client.stick-model
kind: guide
folders:
  - client_scripts
examples:
  - core.client.stick-model.example1
---

Save this in `kubejs/client_scripts/stick-model.js`. Restart Minecraft and open a world.

## Syntax

`event.itemModel(id, builder)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stick'` | The item whose model file you want to generate. |
| `builder` | `model => { … }` | Choose the parent and the textures for the model. |

## Example

```javascript
// Generate client assets after the mods supply their resources.
ClientEvents.generateAssets('after_mods', event => {
	// Select the stick and provide a function to build its model.
	event.itemModel('minecraft:stick', model => {
		// Use the handheld parent for the item.
		model.parent('minecraft:item/handheld')
		// Set the first texture layer to the vanilla blaze rod.
		model.texture('layer0', 'minecraft:item/blaze_rod')
	})
})
```

## What it does

The loaded stick model uses the handheld parent and the vanilla blaze rod texture. The diamond model still uses its original texture.

Call `model.parent(...)` and `model.texture(...)` on separate lines. The parent setter returned no builder to chain the texture call onto.
