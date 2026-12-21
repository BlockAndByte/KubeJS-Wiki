---
title: Read player movement statistics
topic_id: core.server.player-stats
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-stats.example
section: Server scripts
related:
  - core.server.stat-mobs
  - core.server.stat-damage
  - core.server.stat-timers
  - core.server.util-stat
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`player.stats` exposes play time and jump count alongside the walking, sprinting, swimming and crouching distances.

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
