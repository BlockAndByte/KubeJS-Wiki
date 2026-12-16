---
layout: wiki
title: "Read a food effect\u2019s amplifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-amplifier ' +
			new Food()
				.effect('minecraft:speed', 200, 1, 0.5)
				.getEffects()
				.get(0)
				.effects()
				.get(0)
				.getAmplifier()
	)
})
```

## What it does

Reads the stored Speed amplifier of `1`. The amplifier uses zero-based numbering.
