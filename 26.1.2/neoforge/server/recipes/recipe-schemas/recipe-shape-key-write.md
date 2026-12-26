---
title: Check whether a field is always written
topic_id: core.server.recipe-shape-key-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-key-write.example
section: Server scripts
related:
  - core.server.recipe-shape-functions
  - core.server.recipe-schema-visibility
  - core.server.recipe-shape-key-excluded
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`key.alwaysWrite` reads the flag for always writing this field. A false flag alone does not establish which fields a particular recipe will serialize.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info('recipe-shape-key-write ' + source.getKey('experience').alwaysWrite)
})
```

## What it does

The experience field’s `alwaysWrite` flag is false.
