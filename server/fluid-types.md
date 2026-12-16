---
layout: wiki
title: "Look up a fluid type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the type result in id.
	const id = Fluid.getId(Fluid.getType('minecraft:water'))
	console.info(
		'fluid-types ' +
			(id +
				' ' +
				Fluid.getTypes().size() +
				' ' +
				Fluid.exists(id) +
				' ' +
				Fluid.exists('minecraft:unknown_example'))
	)
})
```

## What it does

Looks up water, reads its ID back, and counts registered fluid types. Water exists. The test ID `minecraft:unknown_example` does not. The count depends on the pack.
