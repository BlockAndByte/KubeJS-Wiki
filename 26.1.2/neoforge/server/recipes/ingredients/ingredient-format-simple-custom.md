---
title: Check the ingredient type for a stick
topic_id: core.server.ingredient-format-simple-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-simple-custom.example
section: Server scripts
related:
  - core.server.ingredient-format-tag
  - core.server.ingredient-like
  - core.server.ingredient-format-union-custom
  - core.server.ingredient-format-intersect-custom
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.custom` identifies a custom ingredient implementation. The flag alone cannot tell you which stacks will match.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match a stick.
	const ingredient = Ingredient.of('minecraft:stick')
	console.info('ingredient-format-simple-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for a stick reports `false` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
