---
title: Configure a chest menu slot
topic_id: core.server.player-menu-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-slot.example
section: Server scripts
related:
  - core.server.player-menu-lookup
  - core.server.player-menu-dismiss
  - core.server.player-menu-inventory-clicks
  - core.server.player-menu-slots
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a brown concrete with your main hand. Read the result in the server log.

```javascript
// Match minecraft:brown_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:brown_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Index, amount, simulate only.
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
		})
	})
	console.info('player-menu-slot ' + player.containerMenu.getSlot(0).item.id)
})
```

## What it does

Places a diamond hoe in the first menu slot. The server read back `minecraft:diamond_hoe` at index zero.

The three-argument `openChestGUI` limits the chest to one through six rows. Requesting zero rows gave nine chest slots. Requesting eight gave 54. Both menus also included 36 player slots.
