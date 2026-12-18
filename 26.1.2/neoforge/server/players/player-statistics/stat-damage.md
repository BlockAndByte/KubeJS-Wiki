---
title: Read player damage statistics
topic_id: core.server.stat-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-damage.example
section: Server scripts
related:
  - core.server.stat-items
  - core.server.stat-mobs
  - core.server.player-stats
  - core.server.stat-timers
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Store the stats result in stats.
	const stats = player.stats
	console.info(
		'stat-damage ' +
			[
				stats.damageDealt,
				stats.damageTaken,
				stats.damageAbsorbed,
				stats.damageResisted,
				stats.deaths
			].join(' / ')
	)
})
```

## What it does

Prints damage dealt, taken, absorbed and resisted, then deaths. A new player had zero in each counter.

The additional getters `getDamageDealt_absorbed()`, `getDamageDealt_resisted()` and `getDamageBlocked_by_shield()` read separate counters for absorbed outgoing damage, resisted outgoing damage and damage blocked by a shield.
