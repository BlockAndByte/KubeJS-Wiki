---
layout: wiki
title: "Create a sized ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in sticks.
	const sticks = Ingredient.of('minecraft:stick', 3)
	console.info(
		'sized ' + sticks.count() + ' ' + sticks.ingredient().test(Item.of('minecraft:stick'))
	)
})
```

## What it does

The required count was three. The underlying ingredient accepted a stick.
