---
title: Check matching support for oak in the planks tag
topic_id: core.server.ingredient-format-intersect
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-intersect.example
section: Server scripts
related:
  - core.server.ingredient-format-simple
  - core.server.ingredient-format-union
  - core.server.ingredient-format-except
  - core.server.ingredient-format-tag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the and result in ingredient.
	const ingredient = Ingredient.of('#minecraft:planks').and('minecraft:oak_planks')
	console.info('ingredient-format-intersect ' + ingredient.canBeUsedForMatching())
})
```

## What it does

The ingredient for oak in the planks tag returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
