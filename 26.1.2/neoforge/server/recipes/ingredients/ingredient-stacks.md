---
title: Read ingredient display stacks
topic_id: core.server.ingredient-stacks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-stacks.example
section: Server scripts
related:
  - core.server.ingredient-parse
  - core.server.ingredient-json
  - core.server.ingredient-sized-tag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`stick.asIngredient().test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:stick')` | Item stack to use. |

`ingredient.displayStacks` lists display choices. Use `test(stack)` for matching.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match a stick.
	const stick = Ingredient.of('minecraft:stick')
	console.info(
		'ingredient-stacks ' +
			(stick.stackArray[0].id +
				' ' +
				stick.displayStacks.size() +
				' ' +
				stick.wildcard +
				' ' +
				stick.asIngredient().test(Item.of('minecraft:stick')))
	)
})
```

## What it does

The stick ingredient had one display entry, was not a wildcard and matched a stick.
