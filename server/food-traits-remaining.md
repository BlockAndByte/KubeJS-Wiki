---
layout: wiki
title: "Identify the effect left after removal"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-remaining ' +
			new Food()
				.effect('minecraft:speed', 200, 1, 0.5)
				.effect('minecraft:haste', 100, 0, 1)
				.removeEffect('minecraft:speed')
				.getEffects()
				.get(0)
				.effects()
				.get(0)
				.getDuration()
	)
})
```

## What it does

Speed starts at 200 ticks and Haste at 100. After removing Speed, the first remaining effect lasts 100 ticks, matching Haste.
