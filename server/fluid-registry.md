---
layout: wiki
title: "Inspect fluid registry keys"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the water result in water.
	const water = Fluid.water(250)
	console.info(
		'fluid-registry ' +
			(water.getMod() +
				' ' +
				water.getIdLocation() +
				' ' +
				water.getKey() +
				' ' +
				water.getRegistryId())
	)
})
```

## What it does

Prints the namespace, fluid ID, entry key and registry key. Water belongs to the `minecraft:fluid` registry.
