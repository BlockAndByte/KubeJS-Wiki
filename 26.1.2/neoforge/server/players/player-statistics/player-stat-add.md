---
title: Add to a player statistic
topic_id: core.server.player-stat-add
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-stat-add.example
section: Server scripts
related:
  - core.server.stat-jump
  - core.server.stat-blocks
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a light gray wool with your main hand. Read the result in the server log.

## Syntax

`stats.add(stat, amount)` changes the jump count. `stats.set(stat, saved)` restores the value read before the change.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:light_gray_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`stats.add(jump, 2)` Statistic, increment.

## Example

```javascript
// Match minecraft:light_gray_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:light_gray_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Access the player’s statistics.
	const stats = player.stats
	// Load the Stats Java class.
	const jump = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	// Read the jump statistic.
	const before = stats.get(jump)
	// Statistic, increment.
	stats.add(jump, 2)
	// Read the jump statistic.
	const changed = stats.get(jump)
	// Statistic, value.
	stats.set(jump, before)
	console.info('player-stat-add ' + [changed - before, stats.get(jump) === before].join(' / '))
})
```

## What it does

Adds two to the jump statistic, measures the increase and restores the saved count. The final comparison confirmed that the counter matched the starting value.

Adding a negative amount can take the counter below zero. Adding five to 2,147,483,646 stopped at 2,147,483,647.

## Issues

> `PlayerStatsJS.wrapStat('minecraft:jump')` failed during lookup. Use the registered `Stats.JUMP` value as in the example.
