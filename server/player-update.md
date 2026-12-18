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
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the inventory result in inv.
	const inv = player.inventory
	// Store the times changed result in before.
	const before = inv.timesChanged
	player.sendInventoryUpdate()
	console.info('player-update ' + (inv.timesChanged - before))
})
```

## What it does

Marks the inventory changed. The server inventory’s change counter increased by one. This does not measure when a connected client refreshes.
