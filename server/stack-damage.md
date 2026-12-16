---
layout: wiki
title: "Set item damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
	console.info('damage ' + hoe.toItemString())
})
```

## What it does

The resulting hoe had seven damage points.
