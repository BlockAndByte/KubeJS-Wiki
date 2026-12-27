---
title: "Choose a block render layer"
topic_id: core.startup.block-render-layer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-render-layer.example1
---

Save this in `kubejs/startup_scripts/block-render-layer.js`. Restart the server.

## Syntax

`event.create(id).model(model).renderType(renderType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'layer_oak'` | Registry name for the new entry. |
| `model` | `'minecraft:block/oak_planks'` | Model resource to use. |
| `renderType` | `'cutout'` | Selects the render layer used to draw the block. |

## Example

```javascript
// Choose the block registry and provide a registration callback.
StartupEvents.registry('block',event=>{
	// Use the oak planks model on the cutout layer.
	event.create('layer_oak').model('minecraft:block/oak_planks').renderType('cutout')
	// Use the diamond block model on the translucent layer.
	event.create('layer_gem').model('minecraft:block/diamond_block').renderType('translucent')
})
```

### Example with optional settings

Replace `event.create('layer_gem')` with the following expression. Keep the rest of the chain in place.

`event.create('layer_gem').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The client selected the oak planks sprite for the cutout model and the diamond block sprite for the translucent model. Each model included its requested layer and excluded the other. This check reads the model settings.
