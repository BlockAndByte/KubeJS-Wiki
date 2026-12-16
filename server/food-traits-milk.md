---
layout: wiki
title: "Read the container for milk"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-milk ' +
			new Food(Item.of('minecraft:milk_bucket')).getUsingConvertsTo().getId()
	)
})
```

## What it does

Reads the milk bucket’s configured conversion item. Its ID is `minecraft:bucket`.
