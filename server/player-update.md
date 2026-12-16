---
layout: wiki
title: "Mark the inventory changed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a pink wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:pink_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the inventory result in inv.
	const inv = player.getInventory()
	// Store the times changed result in before.
	const before = inv.getTimesChanged()
	player.sendInventoryUpdate()
	console.info('player-update ' + (inv.getTimesChanged() - before))
})
```

## What it does

Marks the inventory changed. The server inventory’s change counter increased by one. This does not measure when a connected client refreshes.
