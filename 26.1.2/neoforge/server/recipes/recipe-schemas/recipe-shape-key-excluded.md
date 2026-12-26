---
title: Check whether a field is excluded
topic_id: core.server.recipe-shape-key-excluded
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-key-excluded.example
section: Server scripts
related:
  - core.server.recipe-schema-visibility
  - core.server.recipe-shape-key-write
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`key.excluded` indicates whether a field is omitted from the included keys.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info('recipe-shape-key-excluded ' + source.getKey('category').excluded)
})
```

## What it does

The category key reports that it is excluded.
