---
layout: wiki
title: "Check permission levels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a lime concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:lime_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-permission ' + (player.hasPermission(0) + ' / ' + player.hasPermission(2)))
})
```

## What it does

Checks permission levels 0 and 2. The test player passed level 0 and failed level 2.
