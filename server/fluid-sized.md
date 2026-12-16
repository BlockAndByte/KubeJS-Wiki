---
layout: wiki
title: "Set a fluid ingredient amount"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in water.
	const water = Fluid.ingredientOf('minecraft:water')
	// Store the with amount result in a.
	const a = water.withAmount(500)
	// Store the sized ingredient of result in b.
	const b = Fluid.sizedIngredientOf(water, 500)
	// Store the sized ingredient of result in c.
	const c = Fluid.sizedIngredientOf(b)
	console.info(
		'fluid-sized ' +
			(a.amount() + ' ' + b.test(Fluid.water(499)) + ' ' + c.test(Fluid.water(500)))
	)
})
```

## What it does

Both constructors describe 500 mB of water. The filter rejected 499 mB and the copied filter accepted 500 mB.
