---
title: Read the container for milk
topic_id: core.server.food-traits-milk
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-milk.example
section: Server scripts
related:
  - core.server.food-read-bowl
  - core.server.food-traits-honey
  - core.server.food-traits-stew
  - core.server.food-traits-kelp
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
		'food-traits-milk ' +
			new Food(Item.of('minecraft:milk_bucket')).getUsingConvertsTo().id
	)
})
```

## What it does

Reads the milk bucket’s configured conversion item. Its ID is `minecraft:bucket`.
