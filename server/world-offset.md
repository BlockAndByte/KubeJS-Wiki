---
layout: wiki
title: "Offset a block position"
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
	// Store the offset result in a.
	const a = block.offset('up')
	// Store the offset result in b.
	const b = block.offset('up', 3)
	// Store the offset result in c.
	const c = block.offset(4, 0, 0)
	console.info(
		'world-offset ' +
			(a.getY() - block.y + ' / ' + (b.getY() - block.y) + ' / ' + (c.getX() - block.x))
	)
})
```

## What it does

The direction-only form moves one block up. Passing a distance moves three blocks up. The coordinate form moves four blocks east.
