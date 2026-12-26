---
title: Change an ingredient count
topic_id: core.server.ingredient-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-count.example
section: Server scripts
related:
  - core.server.ingredient-or
  - core.server.ingredient-format-simple
  - core.server.ingredient-format-union
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`stick.withCount(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `3` | Number of items in the resulting stack. |

`stick.asStack().count()`

`three.count()`

`ingredient.withCount(count)` creates a sized requirement. Read `count()` on that result for the quantity.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match a stick.
	const stick = Ingredient.of('minecraft:stick')
	// Store the with count result in three.
	const three = stick.withCount(3)
	console.info(
		'ingredient-count ' +
			(stick.asStack().count() +
				' ' +
				three.count() +
				' ' +
				three.ingredient().test(Item.of('minecraft:stick')))
	)
})
```

## What it does

`asStack()` defaults to one stick. `withCount(3)` sets the required count to three. `ingredient()` reads the underlying item test separately.
