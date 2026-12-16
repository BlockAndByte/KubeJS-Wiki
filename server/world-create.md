---
layout: wiki
title: "Create a chicken at a block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Create the entity used by this example.
	const chicken = block.createEntity('minecraft:chicken')
	console.info(
		'world-create ' +
			(chicken.type +
				' / ' +
				(chicken.getX() - block.getX()) +
				' / ' +
				(chicken.getZ() - block.getZ()))
	)
})
```

## What it does

Creates a chicken object at the clicked log’s X and Z coordinates. The example does not spawn it into the world.
