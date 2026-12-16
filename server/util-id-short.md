---
layout: wiki
title: "Shorten a KubeJS identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-short ' +
			(ID.reduceKjs('kubejs:garden') + ' / ' + ID.reduceKjs('minecraft:diamond_hoe'))
	)
})
```

## What it does

Shortens `kubejs:garden` to `garden` and retains `minecraft:diamond_hoe`.
