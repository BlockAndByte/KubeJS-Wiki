---
title: Check the ingredient type for a stick or diamond
topic_id: core.server.ingredient-format-union-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-union-custom.example
section: Server scripts
related:
  - core.server.ingredient-like
  - core.server.ingredient-format-simple-custom
  - core.server.ingredient-format-intersect-custom
  - core.server.ingredient-format-except-custom
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.custom` identifies a custom ingredient implementation. The flag alone cannot tell you which stacks will match.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Accept either a stick or a diamond.
	const ingredient = Ingredient.of('minecraft:stick').or('minecraft:diamond')
	console.info('ingredient-format-union-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for a stick or diamond reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
