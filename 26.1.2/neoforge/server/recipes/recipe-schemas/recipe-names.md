---
title: List aliases for cooking time
topic_id: core.server.recipe-names
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-names.example
section: Server scripts
related:
  - core.server.recipe-functions
  - core.server.recipe-primary
  - core.server.recipe-schema-key
  - core.server.recipe-shape-unique
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`key.names` lists field names. For builder methods, inspect `validFunctionNames` instead.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-names ' + recipe.schema.getKey('cookingtime').names.toString())
})
```

## What it does

The schema lists `cookingtime` as the field name. Function names are listed separately.
