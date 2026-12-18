---
title: Find entities inside a box
topic_id: core.server.level-nearby
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-nearby.example
section: Server scripts
related:
  - core.server.guide-collections-group-first
  - core.server.guide-collections-group-include
  - core.server.entity-search-refresh
  - core.server.guide-collections-group-distant
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a chiseled stone bricks with your main hand. Read the result in the server log.

```javascript
// Match minecraft:chiseled_stone_bricks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:chiseled_stone_bricks', event => {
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
	// Load the AABB Java class.
	const box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Create the area object used below.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	const area = new box(x - 2, y - 2, z - 2, x + 2, y + 2, z + 2)
	console.info(
		'level-nearby ' +
			level.getEntitiesWithin(area).filter(e => e.entityTags().contains('garden_chicken'))
				.length
	)
})
```

## What it does

Counts entities tagged `garden_chicken` in a box centered above the block. With one tagged chicken in the area, the result was 1.
