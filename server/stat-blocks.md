---
layout: wiki
title: "Read block and entity statistics"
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
	// Store the stats result in stats.
	const stats = player.getStats()
	console.info(
		'stat-blocks ' +
			[
				stats.getBlocksMined('minecraft:stone'),
				stats.getKilled('minecraft:chicken'),
				stats.getKilledBy('minecraft:zombie')
			].join(' / ')
	)
})
```

## What it does

Reads the counts of stone mined, chickens killed and deaths attributed to zombies. The fresh test player had zero for each.
