---
layout: wiki
title: "Locate the clicked block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Get player from this event.
	const player = event.player
	// Store the level result in level.
	const level = player.getLevel()
	console.info(
		'player-level ' +
			[
				level.isOverworld(),
				level.getBlock(block.x, block.y, block.z).id,
				level.getBlock(block.getPos()).id
			].join(' / ')
	)
})
```

## What it does

Checks the dimension and gets the clicked block using coordinates and a block position. Both forms returned the same emerald block.
