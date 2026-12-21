---
title: Check the ingredient type for the planks tag
topic_id: core.server.ingredient-format-tag-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-tag-custom.example
section: Server scripts
related:
  - core.server.ingredient-format-intersect-custom
  - core.server.ingredient-format-except-custom
  - core.server.ingredient-strict
  - core.server.ingredient-except
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.custom` identifies a custom ingredient implementation. The flag alone cannot tell you which stacks will match.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match any item in the planks tag.
	const ingredient = Ingredient.of('#minecraft:planks')
	console.info('ingredient-format-tag-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for the planks tag reports `false` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
