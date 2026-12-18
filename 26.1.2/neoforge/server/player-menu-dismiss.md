---
title: Close a server menu
topic_id: core.server.player-menu-dismiss
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-dismiss.example
section: Server scripts
related:
  - core.server.player-menu-change-rows
  - core.server.player-menu-lookup
  - core.server.player-menu-slot
  - core.server.player-menu-inventory-clicks
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a cobblestone with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:cobblestone', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.openChestGUI(Text.of('Garden'), 1, menu => {})
	// Read opened for use below.
	const opened = player.containerMenu !== player.inventoryMenu
	player.closeMenu()
	console.info(
		'player-menu-dismiss ' + (opened + ' / ' + (player.containerMenu === player.inventoryMenu))
	)
})
```

## What it does

Opens a one-row chest menu, then closes it. The server switched back to the player inventory menu.
