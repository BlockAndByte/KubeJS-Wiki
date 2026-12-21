---
title: Read player activity totals
topic_id: core.server.stat-mobs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-mobs.example
section: Server scripts
related:
  - core.server.stat-blocks
  - core.server.stat-items
  - core.server.stat-damage
  - core.server.player-stats
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Read `mobKills`, `animalsBred`, `playerKills` and `fishCaught` from `player.stats`.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Access the player’s statistics.
	const stats = player.stats
	console.info(
		'stat-mobs ' +
			[
				stats.mobKills,
				stats.animalsBred,
				stats.playerKills,
				stats.fishCaught
			].join(' / ')
	)
})
```

## What it does

Reads mob kills, animals bred, player kills and fish caught. The test player had no recorded activity.
