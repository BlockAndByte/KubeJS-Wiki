---
title: "Set a block tint"
topic_id: core.startup.block-tint
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tint.example1
---

Save this in `kubejs/startup_scripts/block-tint.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).model(model).color(callback).notSolid().opaque(enabled).fullBlock(enabled).renderType(renderType).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'fern_tile'` | Registry name for the new entry. |
| `model` | `'minecraft:block/oak_leaves'` | Model resource to use. |
| `color.callback` | `(state,level,pos,index) => { … }` | Returns the tint to apply to the rendered layer. |
| `opaque.enabled` | `false` | Controls whether the block is treated as opaque. |
| `fullBlock.enabled` | `false` | Controls whether the block is treated as a full block. |
| `renderType` | `'cutout'` | Selects the render layer used to draw the block. |
| `item.callback` | `item => { … }` | Configures the item form of the registered block. |

`event.create(id).model(model).color(index, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ice_tile'` | Registry name for the new entry. |
| `model` | `'minecraft:block/ice'` | Model resource to use. |
| `index` | `1` | Tint layer to which this colour applies. |
| `callback` | `(state,level,pos,index) => { … }` | Returns the tint to apply to the rendered layer. |

## Example

```javascript
// Register two blocks in the block registry.
StartupEvents.registry('block',event=>{
	// Use the leaf model for the first block.
	event.create('fern_tile').model('minecraft:block/oak_leaves')
		// Return green for the supplied state, level, position and tint index.
		.color((state,level,pos,index)=>Color.of(0x00ff00))
		// Disable occlusion and select cutout rendering.
		.notSolid().opaque(false).fullBlock(false).renderType('cutout')
		// Limit the block item to 16 per stack.
		.item(item=>item.maxStackSize(16))
	// Use the ice model for the second block.
	event.create('ice_tile').model('minecraft:block/ice')
		// For tint index one, return blue from the callback.
		.color(1,(state,level,pos,index)=>Color.of(0x0000ff))
})
```

### Example with optional settings

Replace `event.create('fern_tile')` with the following expression. Keep the rest of the chain in place.

`event.create('fern_tile').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The client returned green for the first block's tint at index zero and blue for the second block at index one. A model needs a matching tint index to show the color. These checks read the color provider directly. A fixed tint returned the same red on layers zero and one. Two fixed tints using the same color compared equal. A blue tint compared unequal. These checks read the color values without inspecting the rendered block.
