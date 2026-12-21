---
title: Read the container for honey
topic_id: core.server.food-traits-honey
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-honey.example
section: Server scripts
related:
  - core.server.food-read-apple
  - core.server.food-read-bowl
  - core.server.food-traits-milk
  - core.server.food-traits-stew
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`getUsingConvertsTo()` reads the configured remainder stack. Read `.id` for the item identifier.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-honey ' +
			new Food(Item.of('minecraft:honey_bottle')).getUsingConvertsTo().id
	)
})
```

## What it does

Reads the conversion item from a honey bottle. Its ID is `minecraft:glass_bottle`.
