---
layout: wiki
title: "Track a feather entering a slot"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.inventoryChanged with the callback below.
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
