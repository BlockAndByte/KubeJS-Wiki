---
layout: wiki
title: "Read player movement speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Get player from this event.
	const player = event.player
	console.info(
		'player-speed-read ' +
			[player.getDefaultMovementSpeed(), player.getTotalMovementSpeed()].join(' / ')
	)
})
```

## What it does

The base and total movement speeds were both about 0.1 for the unmodified test player.
