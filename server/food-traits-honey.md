---
layout: wiki
title: "Read the container for honey"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-honey ' +
			new Food(Item.of('minecraft:honey_bottle')).getUsingConvertsTo().getId()
	)
})
```

## What it does

Reads the conversion item from a honey bottle. Its ID is `minecraft:glass_bottle`.
