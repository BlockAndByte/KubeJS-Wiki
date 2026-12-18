---
layout: wiki
title: "Read the player every 100 client ticks"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Run this handler on each matching game tick.
ClientEvents.tick(event => {
	if (!event.player || event.player.tickCount % 100 !== 0) return
	console.info(
		'client tick ' + event.player.name.string + ' ' + event.entity.type
	)
})
```

## What it does

Checks that the local player exists before reading the tick count. Logs the name and entity type at multiples of 100.
