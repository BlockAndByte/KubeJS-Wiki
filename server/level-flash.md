---
layout: wiki
title: "Create a visual lightning bolt"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an andesite with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:andesite', event => {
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
	level.spawnLightning(x, y, z, true)
	console.info('level-flash ' + 'lightning')
})
```

## What it does

Creates one lightning bolt in visual-only mode with no player assigned as its cause. The check inspected the entity before its first tick.
