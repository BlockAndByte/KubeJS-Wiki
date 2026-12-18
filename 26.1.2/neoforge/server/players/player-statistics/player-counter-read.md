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
