---
title: "Read mining speed"
topic_id: core.server.harvest-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.harvest-speed.example1
---

> Use a disposable test world. The example replaces the block at (0, 80, 0) with stone.

Look for `harvest-speed` in the log.

Save this in `kubejs/server_scripts/harvest-speed.js`. Start the server.

The script replaces the Overworld block at (0, 80, 0) with stone. Reserve this position in a disposable world.

## Syntax

`pick.getHarvestSpeed()`

`pick.getHarvestSpeed(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `stone` | Block to use. |

`s.getHarvestSpeed(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `stone` | Block to use. |

`pick.getHarvestSpeed(block)` checks the tool against a block at a specific position.

## Example

```javascript
// Read mining speed.
ServerEvents.loaded(event => {
	// Select a stick for comparison.
	const s = Item.of('minecraft:stick')
	// Read mining speed.
	const stone = event.server.overworld().getBlock(0, 80, 0)
	stone.set('minecraft:stone')
	// Prepare the diamond pickaxe.
	const pick = Item.of('minecraft:diamond_pickaxe')
	console.info(
		'harvest-speed speed ' +
			[
				pick.getHarvestSpeed(),
				pick.getHarvestSpeed(stone),
				s.getHarvestSpeed(stone)
			].join('/')
	)
})
```

## What it does

A diamond pickaxe returned 8 from `getHarvestSpeed(stone)` with a stone block reference, and 1 with no argument. A stick returned 1 against the same stone.
