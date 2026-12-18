---
title: Locate the clicked block
topic_id: core.server.player-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-level.example
section: Server scripts
related:
  - core.server.player-spawn-check
  - core.server.lookup-normalized-name
  - core.server.world-players
  - core.server.player-profile
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Store the level result in level.
	const level = player.level
	console.info(
		'player-level ' +
			[
				level.overworld,
				level.getBlock(block.x, block.y, block.z).id,
				level.getBlock(block.pos).id
			].join(' / ')
	)
})
```

## What it does

Checks the dimension and gets the clicked block using coordinates and a block position. Both forms returned the same emerald block.
