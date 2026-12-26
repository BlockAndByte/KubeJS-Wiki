---
title: Require planks from a tag
topic_id: core.server.ingredient-sized-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-sized-tag.example
section: Server scripts
related:
  - core.server.ingredient-json
  - core.server.ingredient-stacks
  - core.server.ingredient-sugar
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`SizedIngredient.ofTag(tag, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'minecraft:planks'` | Identifies the tag. |
| `count` | `2` | Number of items selected from the tag. |

`SizedIngredient.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `Ingredient.of('minecraft:stick')` | Item or stack to use. |
| `count` | `2` | Number of units in the resulting stack or ingredient. |

`Ingredient.of(existing)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `existing` | `'minecraft:stick'` | Existing value used as the conversion source. |

`SizedIngredient.of(existing)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `existing` | `other` | Existing value used as the conversion source. |

`SizedIngredient.ofTag(tag, count)` takes the tag ID without `#` and a required quantity. `SizedIngredient.of(existing)` copies a sized requirement.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of tag result in two.
	// ID, count.
	const two = SizedIngredient.ofTag('minecraft:planks', 2)
	// Ingredient, required count.
	const other = SizedIngredient.of(Ingredient.of('minecraft:stick'), 2)
	// Build a sized ingredient from the existing one.
	const copy = SizedIngredient.of(other)
	console.info(
		'ingredient-sized-tag ' +
			// Item, count.
			(two.test(Item.of('minecraft:oak_planks', 2)) +
				' ' +
				two.test(Item.of('minecraft:oak_planks')) +
				' ' +
				copy.count())
	)
})
```

## What it does

The planks filter accepted two oak planks and rejected one. Copying the two-stick ingredient preserved its required count.
