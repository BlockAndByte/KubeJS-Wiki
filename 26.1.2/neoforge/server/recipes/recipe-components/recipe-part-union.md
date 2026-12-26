---
title: Combine two component types
topic_id: core.server.recipe-part-union
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-union.example
section: Server scripts
related:
  - core.server.recipe-part-empty
  - core.server.recipe-part-ignored
  - core.server.recipe-part-conditional-flag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.or(other).typeInfo().toString()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `glass.schema.getKey('result').component` | Alternative ingredient to accept. |

`ingredient.or(other)` combines two component types. The second component comes from the result field.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info(
		'recipe-part-union ' +
			ingredient.or(glass.schema.getKey('result').component).typeInfo().toString()
	)
})
```

## What it does

The reported type accepts an ingredient or an item stack.
