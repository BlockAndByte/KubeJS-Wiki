---
layout: wiki
title: "Read and restore the cursor stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a white wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:white_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.getMouseItem().isEmpty()) return
	player.setMouseItem(Item.of('minecraft:diamond_hoe'))
	// Store the mouse item result in held.
	const held = player.getMouseItem().id
	player.setMouseItem(Item.getEmpty())
	console.info('player-cursor ' + [held, player.getMouseItem().isEmpty()].join(' / '))
})
```

## What it does

If the cursor is empty, temporarily assigns it a hoe. Reads the item ID and restores the empty stack. This checks server menu state.
