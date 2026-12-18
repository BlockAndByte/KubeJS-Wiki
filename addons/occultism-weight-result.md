---
layout: wiki
title: "Set an Occultism result weight"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Set quantity and weight separately.

```javascript
// Run once on the first player tick after the script loads.
let weightresultChecked = false

// Set quantity and weight separately.
PlayerEvents.tick(event => {
	if (weightresultChecked) return
	weightresultChecked = true
	// Create a result containing two sticks with weight five.
	const output = WeightedRecipeResult.of('minecraft:stick', 2, 5)
	console.info('Output weight ' + output.stack.getCount() + '/' + output.weight())
})
```

## What it does

The stack count is two and the selection weight is five. This example builds the result without running a ritual.
