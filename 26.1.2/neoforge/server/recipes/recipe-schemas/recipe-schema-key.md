---
title: Find an ingredient schema key
topic_id: core.server.recipe-schema-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-key.example
section: Server scripts
related:
  - core.server.recipe-schema-processors
  - core.server.recipe-schema-required
  - core.server.recipe-shape-unique
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.schema.getKey(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'ingredient'` | Name used to identify the entry. |

`schema.getKey(name)` looks up a known field by name.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-key ' + recipe.schema.getKey('ingredient').name)
})
```

## What it does

The field lookup returns the key named `ingredient`.
