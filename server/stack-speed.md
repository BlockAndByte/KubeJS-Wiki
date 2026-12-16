---
layout: wiki
title: "Inspect default harvest speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	console.info('speed ' + hoe.getHarvestSpeed() + ' ' + hoe.getTypeData().size())
})
```

## What it does

Without a target block the hoe returned a speed of one. Its type data map was empty.
