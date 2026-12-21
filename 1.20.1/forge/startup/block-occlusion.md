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

`item.maxStackSize(16)`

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

## What it does

The block with `notSolid()` returned false from `canOcclude()` while the control returned true. Tested separately, `notSolid()` disabled occlusion and solid rendering while keeping a full collision shape. Neither `opaque(false)` nor `fullBlock(false)` alone changed those three checks. With `transparent(true)` the shade brightness reached one.
