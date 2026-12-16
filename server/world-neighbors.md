---
layout: wiki
title: "Find neighboring blocks"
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
		'world-neighbors ' +
			[
				block.getDown(),
				block.getUp(),
				block.getNorth(),
				block.getSouth(),
				block.getWest(),
				block.getEast()
			]
				.map(b => [b.x - block.x, b.y - block.y, b.z - block.z].join(','))
				.join(' / ')
	)
})
```

## What it does

Right-click a log to print offsets in down, up, north, south, west and east order. North decreases Z. East increases X.
