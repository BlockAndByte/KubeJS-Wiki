---
title: Read the poisonous potato effect chance
topic_id: core.server.food-traits-potato
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-potato.example
section: Server scripts
related:
  - core.server.food-traits-kelp
  - core.server.food-read-fast
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.get(0).probability()` reads the configured chance for the first group.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-potato ' +
			new Food(Item.of('minecraft:poisonous_potato')).effects.get(0).probability()
	)
})
```

## What it does

The first effect group has a stored probability of approximately 60%. The server log shows the full floating-point value.
