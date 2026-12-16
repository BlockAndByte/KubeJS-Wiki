---
layout: wiki
title: "Track a chest opening"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.chestOpened with the callback below.
PlayerEvents.chestOpened(event => {
	console.info(
		'chestOpened ' +
			event.player.getName().getString() +
			' ' +
			(event.getBlock() ? event.getBlock().id : 'no block') +
			' slots=' +
			event.getInventory().getContainerSize()
	)
})
```

## What it does

Logs the player name, block ID and number of inventory slots when a chest menu opens. A placed chest returned `minecraft:chest`. A chest menu opened from a standalone inventory returned `null` for `getBlock()`, so the script checks for a block first. Both inventories held 27 slots.
