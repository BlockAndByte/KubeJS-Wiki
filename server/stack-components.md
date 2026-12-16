---
layout: wiki
title: "Set count and components together"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe', 1, { 'minecraft:damage': 8 })
	console.info('damage_count ' + hoe.toItemString())
})
```

## What it does

The second argument sets the count to one. The third applies eight damage points.
