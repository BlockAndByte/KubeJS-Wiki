---
title: Track a menu opening
topic_id: core.server.inventory-open
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-open.example
section: Server scripts
related:
  - core.server.inventory-slot
  - core.server.inventory-close
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle PlayerEvents.inventoryOpened with the callback below.
PlayerEvents.inventoryOpened(event => {
	console.info(
		'inventoryOpened ' +
			event.player.name.string +
			' ' +
			event.inventoryContainer.containerId
	)
})
```

## What it does

Prints the player name and menu ID. The two test menus had IDs 1 and 2.
