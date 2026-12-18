---
title: Track a feather entering a slot
topic_id: core.server.inventory-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-slot.example
section: Server scripts
related:
  - core.server.chest-close
  - core.server.chest-open
  - core.server.inventory-close
  - core.server.inventory-open
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle PlayerEvents.inventoryChanged with the callback below.
// Filter, event handler.
PlayerEvents.inventoryChanged('minecraft:feather', event => {
	console.info(
		'inventoryChanged ' +
			event.entity.name.string +
			' ' +
			event.item.id +
			' slot=' +
			event.slot
	)
})
```

## What it does

Placing a feather in the first hotbar slot logged `minecraft:feather` and slot `0`.
