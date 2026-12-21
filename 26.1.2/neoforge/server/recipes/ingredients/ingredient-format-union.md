---
title: Check matching support for a stick or diamond
topic_id: core.server.ingredient-format-union
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-union.example
section: Server scripts
related:
  - core.server.ingredient-count
  - core.server.ingredient-format-simple
  - core.server.ingredient-format-intersect
  - core.server.ingredient-format-except
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.canBeUsedForMatching()` checks matching support. To try a particular item, use `ingredient.test(stack)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Accept either a stick or a diamond.
	const ingredient = Ingredient.of('minecraft:stick').or('minecraft:diamond')
	console.info('ingredient-format-union ' + ingredient.canBeUsedForMatching())
})
```

## What it does

The ingredient for a stick or diamond returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
