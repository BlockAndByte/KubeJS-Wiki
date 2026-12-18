---
title: Open a chest menu by right-clicking a block
topic_id: core.server.player-chest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-chest.example
section: Server scripts
related:
  - core.server.player-menu-thrown
  - core.planned.chest-screen-delivery
  - core.server.player-menu-rows
  - core.server.player-menu-inventory
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a magenta concrete with your main hand. Read the result in the server log.

```javascript
// Match minecraft:magenta_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:magenta_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {})
	console.info('player-chest ' + player.containerMenu.slots.size())
})
```

## What it does

Opens a chest menu with nine slots. The server menu contained 45 slots including the 36 player inventory slots.
