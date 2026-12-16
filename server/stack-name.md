---
layout: wiki
title: "Name an item stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Create the item stack used below.
	const named = Item.of('minecraft:diamond_hoe', { 'minecraft:custom_name': 'Garden Hoe' })
	console.info(
		'compare ' +
			hoe.areItemsEqual(named) +
			' ' +
			hoe.areComponentsEqual(named) +
			' ' +
			named.toItemString() +
			' ' +
			named.getComponentString()
	)
})
```

## What it does

Both hoes had the same item type but different components. `toItemString()` printed the full stack and `getComponentString()` printed the component changes.

## Issues

> `withCustomName()` raised a Java method conflict in the test installation. The `minecraft:custom_name` component worked.
