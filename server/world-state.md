---
layout: wiki
title: "Read a log axis"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-state ' +
			(block.blockState +
				' / ' +
				block.properties.get('axis') +
				' / ' +
				block.toBlockStateString() +
				' / ' +
				block.item.id)
	)
})
```

## What it does

A vertical oak log reported axis `y`. Its state string included the axis. Its item ID was `minecraft:oak_log`.
