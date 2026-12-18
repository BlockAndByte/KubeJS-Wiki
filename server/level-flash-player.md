---
layout: wiki
title: "Set the player associated with a visual bolt"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a polished andesite with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:polished_andesite', event => {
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
	level.spawnLightning(x, y, z, true, player)
	console.info('level-flash-player ' + 'player bolt')
})
```

## What it does

Creates one visual-only bolt. The bolt’s cause is the player who clicked the block.
