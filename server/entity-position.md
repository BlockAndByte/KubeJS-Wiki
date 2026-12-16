---
layout: wiki
title: "Set entity coordinates"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	mob.setX(block.x + 1)
	mob.setY(block.y + 2)
	mob.setZ(block.z + 3)
	console.info(
		'entity-position ' +
			[mob.getX() - block.x, mob.getY() - block.y, mob.getZ() - block.z].join(' / ')
	)
})
```

## What it does

Sets X, Y and Z separately on a new chicken object. Its coordinates ended one, two and three blocks above the corresponding log coordinates.
