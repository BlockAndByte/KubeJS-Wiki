---
layout: wiki
title: "Read the container for mushroom stew"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-stew ' +
			new Food(Item.of('minecraft:mushroom_stew')).getUsingConvertsTo().getId()
	)
})
```

## What it does

Reads the conversion item configured for mushroom stew. The server logs `minecraft:bowl`.
