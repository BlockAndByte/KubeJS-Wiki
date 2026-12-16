---
layout: wiki
title: "Read player time counters"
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
		'stat-timers ' +
			[
				stats.getPlayTime(),
				stats.getTimeSinceDeath(),
				stats.getTimeSinceRest(),
				stats.getTimeCrouchTime()
			].join(' / ')
	)
})
```

## What it does

Reads play time, time since death, time since rest and crouching time from the player statistics. All four started at zero.
