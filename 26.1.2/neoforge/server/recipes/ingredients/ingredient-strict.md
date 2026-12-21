---
title: Compare component filters
topic_id: core.server.ingredient-strict
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-strict.example
section: Server scripts
related:
  - core.server.ingredient-format-except-custom
  - core.server.ingredient-format-tag-custom
  - core.server.ingredient-except
  - core.server.ingredient-instance-tag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.withData(items, components, strict)` takes the allowed items first and the component map second. Pass `false` for the name check shown here.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial data value.
	const data = { 'minecraft:custom_name': 'Garden Hoe' }
	// Create the item stack used below.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', data)
	// Check the requested component without strict matching.
	// Ingredients, component requirements, strict matching.
	const a = Ingredient.withData(['minecraft:diamond_hoe'], data, false)
	// Repeat with strict matching enabled.
	// Ingredients, component requirements, strict matching.
	const b = Ingredient.withData(['minecraft:diamond_hoe'], data, true)
	console.info(
		'ingredient-strict ' +
			(a.test(hoe) + ' ' + b.test(hoe) + ' ' + a.test(Item.of('minecraft:diamond_hoe')))
	)
})
```

## What it does

The `false` filter accepted the named hoe and rejected the ordinary one. The `true` filter rejected the named hoe too. Use the first form for this example.
