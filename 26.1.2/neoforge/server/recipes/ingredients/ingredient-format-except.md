---
title: Check matching support for planks except oak
topic_id: core.server.ingredient-format-except
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-except.example
section: Server scripts
related:
  - core.server.ingredient-format-union
  - core.server.ingredient-format-intersect
  - core.server.ingredient-format-tag
  - core.server.ingredient-like
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.canBeUsedForMatching()` checks matching support. To try a particular item, use `ingredient.test(stack)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match planks other than oak.
	const ingredient = Ingredient.of('#minecraft:planks').except('minecraft:oak_planks')
	console.info('ingredient-format-except ' + ingredient.canBeUsedForMatching())
})
```

## What it does

The ingredient for planks except oak returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
