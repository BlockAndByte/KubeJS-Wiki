---
title: "Choose the item returned by Pick Block"
topic_id: core.startup.pick-block
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.pick-block.example1
---

Save this in `kubejs/startup_scripts/pick-block.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.setPickBlockItem(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |

`ctx.setPickBlockItem(item)` selects the clone stack independently of ordinary drops.

## Example

```javascript
// Select the block registry and supply a callback.
StartupEvents.registry('block', event => {
	// Register the target block with zero blast resistance.
	event.create('target').resistance(0)
		.pickBlock(ctx => ctx.setPickBlockItem('minecraft:diamond_hoe'))
})
```

### Example with optional settings

Replace `event.create('target')` with the following expression. Keep the rest of the chain in place.

`event.create('target').hardness(2).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The target block returned a diamond hoe when the game requested its clone stack. This does not change its loot table. The callback retained its original level, position and state after the picked item was changed to a diamond hoe.
