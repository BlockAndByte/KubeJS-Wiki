---
title: Exclude an item from a tag
topic_id: core.server.ingredient-except
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-except.example
section: Server scripts
related:
  - core.server.ingredient-format-tag-custom
  - core.server.ingredient-data
  - core.server.ingredient-instance-tag
  - core.server.ingredient-instance-first
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Ingredient.of(value).except(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'#minecraft:planks'` | Item, tag or list of alternatives accepted by the ingredient. |
| `other` | `'minecraft:oak_planks'` | Ingredient excluded from the original match. |

`ingredient.except(other)` removes matches from this filter without editing the original tag.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Keep planks other than oak.
	const other = Ingredient.of('#minecraft:planks').except('minecraft:oak_planks')
	console.info(
		'ingredient-except ' +
			(Ingredient.of('#minecraft:planks').test(Item.of('minecraft:spruce_planks')) +
				' ' +
				other.test(Item.of('minecraft:oak_planks')) +
				' ' +
				other.test(Item.of('minecraft:spruce_planks')))
	)
})
```

## What it does

First checks that spruce is in the tag. Removing oak from this ingredient leaves spruce available.
