---
title: Track a chest opening
topic_id: core.server.chest-open
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-open.example
section: Server scripts
related:
  - core.server.player-tick
  - core.server.chest-close
  - core.server.inventory-slot
  - core.server.inventory-close
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle PlayerEvents.chestOpened with the callback below.
PlayerEvents.chestOpened(event => {
	console.info(
		'chestOpened ' +
			event.player.name.string +
			' ' +
			(event.block ? event.block.id : 'no block') +
			' slots=' +
			event.inventory.containerSize
	)
})
```

## What it does

Logs the player name, block ID and number of inventory slots when a chest menu opens. A placed chest returned `minecraft:chest`. A chest menu opened from a standalone inventory returned `null` for `getBlock()`, so the script checks for a block first. Both inventories held 27 slots.
