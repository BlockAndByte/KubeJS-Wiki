---
title: Count effects inside a golden apple group
topic_id: core.server.food-traits-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-count.example
section: Server scripts
related:
  - core.server.food-traits-speed
  - core.server.food-traits-remove
  - core.server.food-traits-gold
  - core.server.food-traits-remaining
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.size()` counts groups. `effects.get(0).effects().size()` counts individual effects in the first group.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-count ' +
			new Food(Item.of('minecraft:golden_apple')).effects.get(0).effects().size()
	)
})
```

## What it does

The first status effect group contains two individual effects. Counting groups alone gives a different result.
