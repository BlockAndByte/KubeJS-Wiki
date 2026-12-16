---
layout: wiki
title: "Read a food effect\u2019s duration"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-duration ' +
			new Food()
				.effect('minecraft:speed', 200, 1, 0.5)
				.getEffects()
				.get(0)
				.effects()
				.get(0)
				.getDuration()
	)
})
```

## What it does

The first Speed effect has a duration of 200 ticks, or 10 seconds at 20 ticks per second.
