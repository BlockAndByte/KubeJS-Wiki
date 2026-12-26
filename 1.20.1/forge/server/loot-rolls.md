---
title: "Set the number of chest loot rolls"
topic_id: core.server.loot-rolls
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-rolls.example1
---

Save this in `kubejs/server_scripts/loot-rolls.js`. Start the server.

## Syntax

`pool.setUniformRolls(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `min` | `2` | Lower bound of the range. |
| `max` | `2` | Upper bound of the range. |

`pool.setUniformRolls(min, max)` sets the roll range. The carrot arguments are the item ID, weight and stack count. The apple pool uses three trials with success probability one.

## Example

```javascript
// Select the chest loot event.
ServerEvents.chestLootTables(event => {
	// Name the table and supply its builder.
	event.addChest('kubejs:produce', table => {
		table.addPool(pool => {
			// Use two as both the minimum and maximum roll count.
			pool.setUniformRolls(2,2)
			// Choose carrots, weight one and a stack size of three.
			pool.addItem('minecraft:carrot',1,3)
		})
		table.addPool(pool => {
			// Run three trials with a probability of one per trial.
			pool.setBinomialRolls(3,1)
			// Choose apples with a weight of one.
			pool.addItem('minecraft:apple',1)
		})
	})
})
```

## What it does

Two rolls of three carrots produced six carrots. The apple pool ran three trials with a success probability of one, giving three apples.
