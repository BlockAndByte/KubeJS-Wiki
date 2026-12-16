---
layout: wiki
title: "Count effects inside a golden apple group"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-count ' +
			new Food(Item.of('minecraft:golden_apple')).getEffects().get(0).effects().size()
	)
})
```

## What it does

The first status effect group contains two individual effects. Counting groups alone gives a different result.
