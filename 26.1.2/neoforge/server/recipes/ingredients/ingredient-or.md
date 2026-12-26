---
title: Accept either ingredient
topic_id: core.server.ingredient-or
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-or.example
section: Server scripts
related:
  - core.server.ingredient-count
  - core.server.ingredient-format-simple
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`stick.or(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `'minecraft:diamond'` | Alternative ingredient to accept. |

`either.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:' + id)` | Item stack to use. |

`ingredient.or(other)` accepts either filter. Use `test(stack)` to check a candidate.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match a stick.
	const stick = Ingredient.of('minecraft:stick')
	// Allow either sticks or diamonds.
	const either = stick.or('minecraft:diamond')
	console.info(
		'ingredient-or ' +
			['stick', 'diamond', 'coal']
				.map(id => either.test(Item.of('minecraft:' + id)))
				.join(', ')
	)
})
```

## What it does

Accepts a stick or a diamond and rejects coal.
