---
layout: wiki
title: "Shorten a Minecraft identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-reduce ' +
			(ID.reduce('minecraft:diamond_hoe') + ' / ' + ID.reduce('kubejs:garden'))
	)
})
```

## What it does

Shortens `minecraft:diamond_hoe` to `diamond_hoe` and retains `kubejs:garden`.
