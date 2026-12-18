---
title: Spawn a chicken at a chosen position
topic_id: core.server.level-spawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-spawn.example
section: Server scripts
related:
  - core.server.level-create-reason
  - core.server.entity-create
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Each click creates a chicken. Right-click a granite with your main hand. Read the result in the server log.

```javascript
// Match minecraft:granite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:granite', event => {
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
	// Type, callback.
	level.spawnEntity('minecraft:chicken', mob => {
		// X, y, z.
		mob.setPos(x, y, z)
		mob.addTag('garden_chicken')
	})
	console.info('level-spawn ' + 'chicken')
})
```

## What it does

Adds a chicken tagged `garden_chicken` at the center of the space above the block. The server found one new chicken at that position.
