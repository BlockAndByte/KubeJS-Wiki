---
title: Read player movement speed
topic_id: core.server.player-speed-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-speed-read.example
section: Server scripts
related:
  - core.server.world-players
  - core.server.player-profile
  - core.server.player-stage
  - core.server.player-menu-ray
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
	console.info(
		'player-speed-read ' +
			[player.defaultMovementSpeed, player.totalMovementSpeed].join(' / ')
	)
})
```

## What it does

The base and total movement speeds were both about 0.1 for the unmodified test player.
