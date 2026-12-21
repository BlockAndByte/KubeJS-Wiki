---
title: Read the server statistics counter
topic_id: core.server.player-counter-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-counter-read.example
section: Server scripts
related:
  - core.server.stat-timers
  - core.server.util-stat
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a smooth stone with your main hand. Read the result in the server log.

## Syntax

Check `player.statsCounter` for a statistics counter before reading any individual statistic.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:smooth_stone'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:smooth_stone, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:smooth_stone', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-counter-read ' + (player.statsCounter != null))
})
```

## What it does

The test player returned a statistics counter. This checks that the counter is available.
