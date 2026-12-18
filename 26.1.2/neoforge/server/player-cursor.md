---
title: Read and restore the cursor stack
topic_id: core.server.player-cursor
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-cursor.example
section: Server scripts
related:
  - core.server.inventory-local-simulate-extract
  - core.server.world-slots
  - core.server.player-inventory
  - core.server.inventory-local-contents
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a white wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:white_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.mouseItem.empty) return
	player.mouseItem = Item.of('minecraft:diamond_hoe')
	// Store the mouse item result in held.
	const held = player.mouseItem.id
	player.mouseItem = Item.empty
	console.info('player-cursor ' + [held, player.mouseItem.empty].join(' / '))
})
```

## What it does

If the cursor is empty, temporarily assigns it a hoe. Reads the item ID and restores the empty stack. This checks server menu state.
