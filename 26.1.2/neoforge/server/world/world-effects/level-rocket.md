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
  - core.server.level-particles
  - core.server.level-force-particles
  - core.server.level-flash-player
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a diorite with your main hand. Read the result in the server log.

```javascript
// Match minecraft:diorite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:diorite', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Store the above result in pos.
	const pos = event.block.pos.above()
	// Store the x result in x.
	const x = pos.x + 0.5
	// Store the y result in y.
	const y = pos.y
	// Store the z result in z.
	const z = pos.z + 0.5
	// Store the fireworks result in data.
	const data = Item.fireworks({ flight_duration: 1, explosions: [] })
	// X, y, z, firework data, lifetime.
	level.spawnFireworks(x, y, z, data, 20)
	console.info('level-rocket ' + 'rocket')
})
```

## What it does

Creates a firework rocket above the block. Its stored lifetime is 20 ticks. The firework data has flight duration 1 and no explosions.
