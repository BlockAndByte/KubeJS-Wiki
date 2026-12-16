---
layout: wiki
title: "Read the player every 100 client ticks"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Run this handler on each matching game tick.
ClientEvents.tick(event => {
	if (!event.getPlayer() || event.getPlayer().tickCount % 100 !== 0) return
	console.info(
		'client tick ' + event.getPlayer().getName().getString() + ' ' + event.getEntity().type
	)
})
```

## What it does

Checks that the local player exists before reading the tick count. Logs the name and entity type at multiples of 100.
