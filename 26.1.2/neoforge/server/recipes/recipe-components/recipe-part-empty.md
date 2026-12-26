---
title: Check an empty ingredient list
topic_id: core.server.recipe-part-empty
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-empty.example
section: Server scripts
related:
  - core.server.recipe-part-map
  - core.server.recipe-part-pattern
  - core.server.recipe-part-ignored
  - core.server.recipe-part-union
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asList().isEmpty(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `[]` | Value to check with `isEmpty`. |

`ingredient.asList().isEmpty(value)` checks whether the value is empty. Use `allowEmpty()` to check whether that is permitted.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-empty ' + ingredient.asList().isEmpty([]))
})
```

## What it does

The empty array passes the component’s emptiness check.
