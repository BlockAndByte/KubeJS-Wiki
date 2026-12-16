---
layout: wiki
title: "Count configured food effect groups"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-speed ' + new Food().effect('minecraft:speed', 200, 1, 0.5).getEffects().size()
	)
})
```

## What it does

Adds a Speed effect to a temporary builder. Its list contains one effect group.
