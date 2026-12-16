---
layout: wiki
title: "Locate the center of a block"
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
	console.info(
		'world-center ' +
			(block.getCenterX() -
				block.getX() +
				' / ' +
				(block.getCenterY() - block.getY()) +
				' / ' +
				(block.getCenterZ() - block.getZ()) +
				' / ' +
				(block.getPos().getX() === block.getX()))
	)
})
```

## What it does

Right-click an oak log. Each center coordinate is half a block above the corresponding integer coordinate. The position and block report the same X value.
