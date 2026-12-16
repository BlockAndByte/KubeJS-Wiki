---
layout: wiki
title: "Read an apple\u2019s eating time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info('food-read-apple ' + new Food(Item.of('minecraft:apple')).getEatSeconds())
})
```

## What it does

Creates a food builder from a vanilla apple. The server log shows a configured eating time of about 1.6 seconds.
