---
title: Find the primary cooking time function
topic_id: core.server.recipe-primary
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-primary.example
section: Server scripts
related:
  - core.server.recipe-names
  - core.server.recipe-schema-key
  - core.server.recipe-functions
  - core.server.recipe-schema-required
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`key.primaryFunctionName` gives the preferred builder method for the key.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-primary ' + recipe.schema.getKey('cookingtime').primaryFunctionName
	)
})
```

## What it does

The primary function name for `cookingtime` is `time`.
