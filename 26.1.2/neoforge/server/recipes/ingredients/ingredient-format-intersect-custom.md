---
title: Check the ingredient type for oak in the planks tag
topic_id: core.server.ingredient-format-intersect-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-intersect-custom.example
section: Server scripts
related:
  - core.server.ingredient-format-simple-custom
  - core.server.ingredient-format-union-custom
  - core.server.ingredient-format-except-custom
  - core.server.ingredient-format-tag-custom
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.custom` identifies a custom ingredient implementation. The flag alone cannot tell you which stacks will match.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Match oak planks within the planks tag.
	const ingredient = Ingredient.of('#minecraft:planks').and('minecraft:oak_planks')
	console.info('ingredient-format-intersect-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for oak in the planks tag reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
