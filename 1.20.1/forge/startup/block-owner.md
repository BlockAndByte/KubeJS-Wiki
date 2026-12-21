---
title: "Find the builder for a placed block"
topic_id: core.startup.block-owner
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-owner.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-owner.js`

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	global.slate = event
		.create('slate')
		.noDrops()
		.pickBlock(ctx => {})
		.item(i => {
			global.held = i
		})
		.placementState(ctx => {
			global.target = ctx.minecraftBlock
		})
})
```

## What it does

For a basic custom block, the placement callback's minecraftBlock matched the block read through blockState.block after placement. Its blockBuilder and the item builder's blockBuilder both pointed to the original builder. A block item made with `BlockItemBuilder.createObject()` returned its associated block, even when that block had no automatic item. Generating assets directly on the block item builder left the output map empty. Generating block data separately produced one loot table for the block. Calling createAdditionalObjects on a temporary block builder without an item or block entity added neither to its registry.
