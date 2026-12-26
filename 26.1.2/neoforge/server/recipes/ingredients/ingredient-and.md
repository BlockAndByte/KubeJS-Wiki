---
title: Intersect two ingredients
topic_id: core.server.ingredient-and
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-and.example
section: Server scripts
related:
  - core.server.ingredient-instance-first
  - core.server.ingredient-key
  - core.server.ingredient-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.of(value).and(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'#minecraft:planks'` | Item, tag or list of alternatives accepted by the ingredient. |
| `other` | `'minecraft:oak_planks'` | Second ingredient condition that must also match. |

`ingredient.and(other)` requires both filters to match the same stack.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Require oak planks that also belong to the planks tag.
	const both = Ingredient.of('#minecraft:planks').and('minecraft:oak_planks')
	console.info(
		'ingredient-and ' +
			(Ingredient.of('#minecraft:planks').test(Item.of('minecraft:spruce_planks')) +
				' ' +
				both.test(Item.of('minecraft:oak_planks')) +
				' ' +
				both.test(Item.of('minecraft:spruce_planks')))
	)
})
```

## What it does

The planks tag includes spruce. Combining it with oak using `and` accepts oak and rejects spruce.
