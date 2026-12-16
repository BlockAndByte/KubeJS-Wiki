---
layout: wiki
title: "Move an unspawned entity"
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
	mob.teleportTo(block.x + 1, block.y + 2, block.z + 3)
	console.info(
		'entity-teleport ' +
			[mob.getX() - block.x, mob.getY() - block.y, mob.getZ() - block.z].join(' / ')
	)
})
```

## What it does

Moves a chicken object relative to the clicked log and prints each coordinate difference. The script does not spawn it.
