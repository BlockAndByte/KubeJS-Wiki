---
layout: wiki
title: "Read a fluid holder"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the water result in water.
	const water = Fluid.water(250)
	console.info(
		'fluid-holder ' +
			(water.getRegistry().getKey(water.getFluid()) +
				' ' +
				water.asHolder().value() +
				' ' +
				Fluid.getEmpty().isEmpty())
	)
})
```

## What it does

Both lookups identify water. `Fluid.getEmpty()` returns an empty stack.
