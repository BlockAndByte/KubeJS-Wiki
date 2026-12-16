---
layout: wiki
title: "Run every 100 player ticks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler on each matching game tick.
PlayerEvents.tick(event => {
	if (event.getEntity().tickCount % 100 !== 0) return
	console.info('tick ' + event.getEntity().getName().getString())
})
```

## What it does

Checks the player’s tick count and logs a name each time it is divisible by 100.
