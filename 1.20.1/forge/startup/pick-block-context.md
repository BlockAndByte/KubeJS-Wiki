---
title: "Read a block state during pick block"
topic_id: core.startup.pick-block-context
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.pick-block-context.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/pick-block-context.js`

## Syntax

`ctx.blockGetter.getBlockState(position)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `position` | `ctx.blockPos` | Block position in the level. |

`ctx.blockGetter.getBlockState(position)` reads the state at the position supplied by the pick callback.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Register a block with a custom pick handler.
	event.create('preview').pickBlock(ctx => {
		global.lookup = ctx.blockGetter.getBlockState(ctx.blockPos) === ctx.state
		ctx.setPickBlockItem('minecraft:diamond_hoe')
	})
})
```

### Example with optional settings

Replace `event.create('preview')` with the following expression. Keep the rest of the chain in place.

`event.create('preview').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Inside a pick-block callback, `ctx.blockGetter.getBlockState(ctx.blockPos)` matched `ctx.state`. The callback selected a diamond hoe for the block.
