---
title: Read the container for mushroom stew
topic_id: core.server.food-traits-stew
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-stew.example
section: Server scripts
related:
  - core.server.food-traits-honey
  - core.server.food-traits-milk
  - core.server.food-traits-kelp
  - core.server.food-read-fast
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
		'food-traits-stew ' +
			new Food(Item.of('minecraft:mushroom_stew')).getUsingConvertsTo().id
	)
})
```

## What it does

Reads the conversion item configured for mushroom stew. The server logs `minecraft:bowl`.
