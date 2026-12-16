---
layout: wiki
title: "Read the configured food container"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-read-bowl ' +
			new Food().usingConvertsTo(Item.of('minecraft:bowl')).getUsingConvertsTo().getId()
	)
})
```

## What it does

Configures a bowl as the conversion item and reads its ID, `minecraft:bowl`. This example only inspects the builder. It does not change a food item in the game.
