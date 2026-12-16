---
layout: wiki
title: "Launch a firework above a block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a diorite with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:diorite', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.getLevel()
	// Store the above result in pos.
	const pos = event.getBlock().getPos().above()
	// Store the x result in x.
	const x = pos.getX() + 0.5
	// Store the y result in y.
	const y = pos.getY()
	// Store the z result in z.
	const z = pos.getZ() + 0.5
	// Store the fireworks result in data.
	const data = Item.fireworks({ flight_duration: 1, explosions: [] })
	level.spawnFireworks(x, y, z, data, 20)
	console.info('level-rocket ' + 'rocket')
})
```

## What it does

Creates a firework rocket above the block. Its stored lifetime is 20 ticks. The firework data has flight duration 1 and no explosions.
