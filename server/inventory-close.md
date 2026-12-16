---
layout: wiki
title: "Track a menu closing"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.inventoryClosed with the callback below.
PlayerEvents.inventoryClosed(event => {
	console.info(
		'inventoryClosed ' +
			event.player.getName().getString() +
			' ' +
			event.getInventoryContainer().containerId
	)
})
```

## What it does

Logs the player name and the same menu ID seen when that menu opened.
