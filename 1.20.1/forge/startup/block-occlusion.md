---
title: "Disable block occlusion"
topic_id: core.startup.block-occlusion
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-occlusion.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-occlusion.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).model(model).color(callback).notSolid().opaque(enabled).fullBlock(enabled).renderType(renderType).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'fern_tile'` | Registry name for the new entry. |
| `model` | `'minecraft:block/oak_leaves'` | Model resource to use. |
| `color.callback` | `(state, level, pos, index) => { … }` | Returns the tint to apply to the rendered layer. |
| `opaque.enabled` | `false` | Controls whether the block is treated as opaque. |
| `fullBlock.enabled` | `false` | Controls whether the block is treated as a full block. |
| `renderType` | `'cutout'` | Selects the render layer used to draw the block. |
| `item.callback` | `item => { … }` | Configures the item form of the registered block. |

`item.maxStackSize(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `16` | Largest number of items permitted in one stack. |

`event.create(id).model(model).color(index, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ice_tile'` | Registry name for the new entry. |
| `model` | `'minecraft:block/ice'` | Model resource to use. |
| `index` | `1` | Tint layer to which this colour applies. |
| `callback` | `(state, level, pos, index) => { … }` | Returns the tint to apply to the rendered layer. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('fern_tile')
		.model('minecraft:block/oak_leaves')
		.color((state, level, pos, index) => Color.of(0x00ff00))
		.notSolid()
		.opaque(false)
		.fullBlock(false)
		.renderType('cutout')
		.item(item => item.maxStackSize(16))
	event
		.create('ice_tile')
		.model('minecraft:block/ice')
		// Disable block occlusion.
		.color(1, (state, level, pos, index) => Color.of(0x0000ff))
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

The block with `notSolid()` returned false from `canOcclude()` while the control returned true. Tested separately, `notSolid()` disabled occlusion and solid rendering while keeping a full collision shape. Neither `opaque(false)` nor `fullBlock(false)` alone changed those three checks. With `transparent(true)` the shade brightness reached one.
