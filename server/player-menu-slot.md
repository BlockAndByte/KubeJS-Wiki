---
layout: wiki
title: "Configure a chest menu slot"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a brown concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:brown_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
		})
	})
	console.info('player-menu-slot ' + player.containerMenu.getSlot(0).getItem().id)
})
```

## What it does

Places a diamond hoe in the first menu slot. The server read back `minecraft:diamond_hoe` at index zero.

The three-argument `openChestGUI` limits the chest to one through six rows. Requesting zero rows gave nine chest slots. Requesting eight gave 54. Both menus also included 36 player slots.
