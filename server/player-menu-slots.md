---
layout: wiki
title: "Fill three adjacent chest menu slots"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an orange concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:orange_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		menu.slot(0, 0, 2, 0, slot => {
			slot.item = Item.of('minecraft:diamond')
		})
	})
	console.info(
		'player-menu-slots ' +
			[0, 1, 2, 3].map(i => player.containerMenu.getSlot(i).getItem().id).join(', ')
	)
})
```

## What it does

Fills slots 0 through 2 in the first row. Both endpoints are included. Slot 3 stayed empty.

`menu.slot(1, 1, 3, 2, callback)` visited slots 10, 11, 12, 19, 20 and 21 in that order. Reversing the corners visited no slots.
