---
layout: wiki
title: "Read player damage statistics"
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
		'stat-damage ' +
			[
				stats.getDamageDealt(),
				stats.getDamageTaken(),
				stats.getDamageAbsorbed(),
				stats.getDamageResisted(),
				stats.getDeaths()
			].join(' / ')
	)
})
```

## What it does

Prints damage dealt, taken, absorbed and resisted, then deaths. A new player had zero in each counter.

The additional getters `getDamageDealt_absorbed()`, `getDamageDealt_resisted()` and `getDamageBlocked_by_shield()` read separate counters for absorbed outgoing damage, resisted outgoing damage and damage blocked by a shield.
