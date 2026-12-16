---
layout: wiki
title: "Track a menu opening"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.inventoryOpened with the callback below.
PlayerEvents.inventoryOpened(event => {
	console.info(
		'inventoryOpened ' +
			event.player.getName().getString() +
			' ' +
			event.getInventoryContainer().containerId
	)
})
```

## What it does

Prints the player name and menu ID. The two test menus had IDs 1 and 2.
