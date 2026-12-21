---
title: Check matching support for the planks tag
topic_id: core.server.ingredient-format-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-tag.example
section: Server scripts
related:
  - core.server.ingredient-format-intersect
  - core.server.ingredient-format-except
  - core.server.ingredient-like
  - core.server.ingredient-format-simple-custom
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.canBeUsedForMatching()` checks matching support. To try a particular item, use `ingredient.test(stack)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match any item in the planks tag.
	const ingredient = Ingredient.of('#minecraft:planks')
	console.info('ingredient-format-tag ' + ingredient.canBeUsedForMatching())
})
```

## What it does

The ingredient for the planks tag returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
