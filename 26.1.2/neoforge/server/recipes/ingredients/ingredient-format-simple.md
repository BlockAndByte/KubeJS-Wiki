---
title: Check matching support for a stick
topic_id: core.server.ingredient-format-simple
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-simple.example
section: Server scripts
related:
  - core.server.ingredient-or
  - core.server.ingredient-count
  - core.server.ingredient-format-union
  - core.server.ingredient-format-intersect
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.canBeUsedForMatching()` checks matching support. To try a particular item, use `ingredient.test(stack)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match a stick.
	const ingredient = Ingredient.of('minecraft:stick')
	console.info('ingredient-format-simple ' + ingredient.canBeUsedForMatching())
})
```

## What it does

The ingredient for a stick returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
