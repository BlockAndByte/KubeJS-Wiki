---
title: Choose a chest menu slot by position
topic_id: core.server.player-menu-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-lookup.example
section: Server scripts
related:
  - core.server.player-menu-button
  - core.server.player-menu-change-rows
  - core.server.player-menu-dismiss
  - core.server.player-menu-slot
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a green terracotta with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:green_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.openChestGUI(Text.of('Garden'), 2, menu => {
		menu.getSlot(2, 1).item = Item.of('minecraft:diamond_hoe')
	})
	console.info('player-menu-lookup ' + player.containerMenu.getSlot(11).item.id)
})
```

## What it does

Column 2 and row 1 select index 11. The server read back the diamond hoe there.
