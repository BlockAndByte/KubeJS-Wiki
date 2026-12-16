---
layout: wiki
title: "Look for nearby players"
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
		'world-players ' +
			(block.getPlayersInRadius().size() + ' / ' + block.getPlayersInRadius(4).size())
	)
})
```

## What it does

Prints the default and four-block player counts. Both were zero in the isolated world with a synthetic player. Counts with connected players may differ.
