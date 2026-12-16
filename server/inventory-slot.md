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
			event.getEntity().getName().getString() +
			' ' +
			event.getItem().id +
			' slot=' +
			event.getSlot()
	)
})
```

## What it does

Placing a feather in the first hotbar slot logged `minecraft:feather` and slot `0`.
