---
layout: wiki
title: "Find entities inside a box"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a chiseled stone bricks with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:chiseled_stone_bricks', event => {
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
	// Load the AABB Java class.
	const box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Create the area object used below.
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
