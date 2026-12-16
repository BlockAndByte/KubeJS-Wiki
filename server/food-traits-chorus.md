---
layout: wiki
title: "Count chorus fruit status effect groups"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-chorus ' + new Food(Item.of('minecraft:chorus_fruit')).getEffects().size()
	)
})
```

## What it does

The builder reports zero status effect groups. This count does not describe other consumption actions such as teleportation.
