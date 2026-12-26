---
title: "Generate block state variants"
topic_id: core.client.block-variants
kind: guide
folders:
  - client_scripts
examples:
  - core.client.block-variants.example1
---

Save this in `kubejs/client_scripts/block-variants.js`. Restart Minecraft.

## Syntax

`state.variant(selector, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `selector` | `'facing=east'` | Block state properties that select this variant. |
| `callback` | `variant => { … }` | Configures the model for the selected state variant. |

`state.variant(selector, callback)` configures one state. The east variant rotates the log model around X and Y and locks the texture coordinates.

## Example

```javascript
// Generate client assets at high priority.
ClientEvents.highPriorityAssets(event=>{
	// Pass the block ID and a callback for its variants.
	event.addBlockState('kubejs:rotor',state=>{
		// Pair a north-facing state with the stone model.
		state.simpleVariant('facing=north','minecraft:block/stone')
		// Pair the east state with a callback that rotates the log model and locks its UV coordinates.
		state.variant('facing=east',variant=>variant.model('minecraft:block/oak_log').x(90).y(180).uvlock())
	})
})
```

## What it does

The north state named the stone model. The east state used the log model with rotations of 90 degrees around X and 180 around Y, with UV lock enabled. This creates a resource definition without registering a block. Two models on one variant serialized as an array in insertion order. A single model retained both rotations and the UV lock flag.
