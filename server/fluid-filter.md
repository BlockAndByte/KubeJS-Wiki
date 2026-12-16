---
layout: wiki
title: "Match fluid components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial data value.
	const data = { 'minecraft:custom_name': 'Spring Water' }
	// Store the of result in water.
	const water = Fluid.of('minecraft:water', 500, data)
	// Store the ingredient of result in a.
	const a = Fluid.ingredientOf(['minecraft:water'], data)
	// Store the ingredient of result in b.
	const b = Fluid.ingredientOf(['minecraft:water'], data, true)
	console.info(
		'fluid-filter ' + (a.test(water) + ' ' + b.test(water) + ' ' + b.test(Fluid.water()))
	)
})
```

## What it does

Both filters matched water carrying the custom name. The filter with the final `true` rejected plain water.
