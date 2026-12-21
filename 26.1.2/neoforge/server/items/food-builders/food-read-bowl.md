---
title: Read the configured food container
topic_id: core.server.food-read-bowl
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-read-bowl.example
section: Server scripts
related:
  - core.server.food-traits-probability
  - core.server.food-read-apple
  - core.server.food-traits-honey
  - core.server.food-traits-milk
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
		'food-read-bowl ' +
			new Food().usingConvertsTo(Item.of('minecraft:bowl')).getUsingConvertsTo().id
	)
})
```

## What it does

Configures a bowl as the conversion item and reads its ID, `minecraft:bowl`. This example only inspects the builder. It does not change a food item in the game.
