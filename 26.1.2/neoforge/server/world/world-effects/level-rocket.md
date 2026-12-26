---
title: Launch a firework above a block
topic_id: core.server.level-rocket
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-rocket.example
section: Server scripts
related:
  - core.server.level-flash
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a diorite with your main hand. Read the result in the server log.

## Syntax

`level.spawnFireworks(x, y, z, data, lifetime)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `x` | X coordinate. |
| `y` | `y` | Y coordinate. |
| `z` | `z` | Z coordinate. |
| `data` | `data` | Firework properties used to build the rocket. |
| `lifetime` | `20` | Number of ticks the rocket lives before bursting. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diorite'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.block.pos.above()`

`level.spawnFireworks(x, y, z, data, lifetime)` uses the supplied firework data and a lifetime of 20 ticks.

`event.block.pos.above()` Choose the space above the clicked block.

## Example

```javascript
// Match minecraft:diorite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:diorite', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Choose the space above the clicked block.
	const pos = event.block.pos.above()
	// Center the X coordinate within the block.
	const x = pos.x + 0.5
	// Use the height of the space above the block.
	const y = pos.y
	// Center the Z coordinate within the block.
	const z = pos.z + 0.5
	// Build firework data with a flight duration and no explosions.
	const data = Item.fireworks({ flight_duration: 1, explosions: [] })
	// X, y, z, firework data, lifetime.
	level.spawnFireworks(x, y, z, data, 20)
	console.info('level-rocket ' + 'rocket')
})
```

## What it does

Creates a firework rocket above the block. Its stored lifetime is 20 ticks. The firework data has flight duration 1 and no explosions.
