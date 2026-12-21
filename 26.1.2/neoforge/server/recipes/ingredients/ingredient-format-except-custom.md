---
title: Check the ingredient type for planks except oak
topic_id: core.server.ingredient-format-except-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-except-custom.example
section: Server scripts
related:
  - core.server.ingredient-format-union-custom
  - core.server.ingredient-format-intersect-custom
  - core.server.ingredient-format-tag-custom
  - core.server.ingredient-strict
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.custom` identifies a custom ingredient implementation. The flag alone cannot tell you which stacks will match.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match planks other than oak.
	const ingredient = Ingredient.of('#minecraft:planks').except('minecraft:oak_planks')
	console.info('ingredient-format-except-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for planks except oak reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
