---
layout: wiki
title: "Read player inventory sizes"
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
	console.info(
		'player-inventory ' +
			[
				player.getInventory().getSlots(),
				player.getCraftingGrid().getSlots(),
				player.getSelectedSlot(),
				player.getMouseItem().isEmpty()
			].join(' / ')
	)
})
```

## What it does

The player inventory handler reported 43 slots, the crafting grid reported four and the selected hotbar index was zero. The cursor stack was empty.
