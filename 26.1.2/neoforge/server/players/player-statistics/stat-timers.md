---
title: Read player time counters
topic_id: core.server.stat-timers
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-timers.example
section: Server scripts
related:
  - core.server.stat-damage
  - core.server.player-stats
  - core.server.util-stat
  - core.server.player-counter-read
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Use `player.stats` to compare total play time with the time since death or rest and time spent crouching.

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
		'stat-timers ' +
			[
				stats.playTime,
				stats.timeSinceDeath,
				stats.timeSinceRest,
				stats.timeCrouchTime
			].join(' / ')
	)
})
```

## What it does

Reads play time, time since death, time since rest and crouching time from the player statistics. All four started at zero.
