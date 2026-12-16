---
layout: wiki
title: "Log a broken block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.broken with the callback below.
BlockEvents.broken('minecraft:cobblestone', event => {
	console.info(
		'broken ' + event.getBlock().id + ' broken by ' + event.getEntity().getName().getString()
	)
})
```

## What it does

Prints the broken cobblestone and the name of the player who broke it.
