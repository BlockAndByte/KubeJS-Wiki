---
layout: wiki
title: "Read a block dimension and biome"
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
		'world-dimension ' +
			(block.getDimension() +
				' / ' +
				block.getDimensionKey() +
				' / ' +
				block.getBiomeId() +
				' / ' +
				block.getLevel().dimension)
	)
})
```

## What it does

Reads the clicked log’s dimension ID, dimension key and biome, then checks the level’s dimension. Both dimension IDs matched in the Overworld.
