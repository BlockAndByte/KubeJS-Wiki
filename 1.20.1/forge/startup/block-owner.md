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

`event.create(id).noDrops().pickBlock(callback).item(callback).placementState(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'slate'` | Registry name for the new entry. |
| `pickBlock.callback` | `ctx => { … }` | Selects the stack returned by the pick-block action. |
| `item.callback` | `i => { … }` | Configures the item form of the registered block. |
| `placementState.callback` | `ctx => { … }` | Returns the state used when this block is placed. |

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

### Example with optional settings

Replace `event.create('slate')` with the following expression. Keep the rest of the chain in place.

`event.create('slate').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

For a basic custom block, the placement callback's minecraftBlock matched the block read through blockState.block after placement. Its blockBuilder and the item builder's blockBuilder both pointed to the original builder. A block item made with `BlockItemBuilder.createObject()` returned its associated block, even when that block had no automatic item. Generating assets directly on the block item builder left the output map empty. Generating block data separately produced one loot table for the block. Calling createAdditionalObjects on a temporary block builder without an item or block entity added neither to its registry.
