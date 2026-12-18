---
layout: wiki
title: "Read the default result weight"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Read the weight assigned to an item string.

```javascript
// Run once on the first player tick after the script loads.
let weightdefaultChecked = false

// Read the weight assigned to an item string.
PlayerEvents.tick(event => {
	if (weightdefaultChecked) return
	weightdefaultChecked = true
	// Create a weighted result without a weight argument.
	const output = WeightedRecipeResult.ofString('minecraft:iron_ingot')
	console.info('Default weight ' + output.weight())
})
```

## What it does

A single item string produces a result with weight one.
