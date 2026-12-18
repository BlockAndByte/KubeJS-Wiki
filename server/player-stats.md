---
layout: wiki
title: "Read player movement statistics"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Store the stats result in stats.
	const stats = player.stats
	console.info(
		'player-stats ' +
			[
				stats.playTime,
				stats.jumps,
				stats.walkDistance,
				stats.sprintDistance,
				stats.swimDistance,
				stats.crouchDistance
			].join(' / ')
	)
})
```

## What it does

Reads the player’s play time, jump count and four movement counters. A new test player had zero for each.
