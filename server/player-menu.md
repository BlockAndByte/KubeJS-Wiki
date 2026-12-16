---
layout: wiki
title: "Read the current menu"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a gray concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:gray_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the open inventory result in menu.
	const menu = player.getOpenInventory()
	console.info('player-menu ' + menu.containerId)
})
```

## What it does

Prints the player’s current menu ID. The test player had the personal inventory menu open and reported zero.
