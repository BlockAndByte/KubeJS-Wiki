---
title: Read block and entity statistics
topic_id: core.server.stat-blocks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-blocks.example
section: Server scripts
related:
  - core.server.player-stat-add
  - core.server.stat-jump
  - core.server.stat-items
  - core.server.stat-mobs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Use a block ID for `getBlocksMined` and entity IDs for `getKilled` and `getKilledBy`. The latter counts deaths caused by that entity type.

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
