---
title: Check whether an apple has a container
topic_id: core.server.food-traits-empty
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-empty.example
section: Server scripts
related:
  - core.server.food-traits-chorus
  - core.server.food-traits-speed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`getUsingConvertsTo()` reads the configured remainder stack. Check `.empty` for an absent remainder.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-empty ' + new Food(Item.of('minecraft:apple')).getUsingConvertsTo().empty
	)
})
```

## What it does

The conversion stack for an apple is empty, so `isEmpty()` returns `true`.
