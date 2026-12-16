---
layout: wiki
title: "Select a hotbar slot"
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
	// Store the selected slot result in selected.
	const selected = player.getSelectedSlot()
	player.setSelectedSlot(2)
	// Store the selected slot result in changed.
	const changed = player.getSelectedSlot()
	player.setSelectedSlot(selected)
	console.info('player-slot ' + [selected, changed, player.getSelectedSlot()].join(' / '))
})
```

## What it does

Saves the selected slot, selects the third hotbar slot and restores the saved index. The log reads 0, 2, 0 if the first slot was originally active.

The hotbar uses indices 0 through 8. `setSelectedSlot(-1)` selected slot 0 and `setSelectedSlot(12)` selected slot 8.
