---
layout: wiki
title: "Test a fluid ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in water.
	const water = Fluid.ingredientOf('minecraft:water')
	console.info('fluid-test ' + (water.test(Fluid.water()) + ' ' + water.test(Fluid.lava())))
})
```

## What it does

The ingredient accepts water and rejects lava.
