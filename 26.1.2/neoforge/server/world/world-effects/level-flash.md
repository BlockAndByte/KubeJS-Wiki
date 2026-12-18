---
title: Create a visual lightning bolt
topic_id: core.server.level-flash
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-flash.example
section: Server scripts
related:
  - core.server.explosion-particles
  - core.server.level-flash-player
  - core.server.level-rocket
  - core.server.level-particles
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an andesite with your main hand. Read the result in the server log.

```javascript
// Match minecraft:andesite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:andesite', event => {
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
	// X, y, z, visual only.
	level.spawnLightning(x, y, z, true)
	console.info('level-flash ' + 'lightning')
})
```

## What it does

Creates one lightning bolt in visual-only mode with no player assigned as its cause. The check inspected the entity before its first tick.
