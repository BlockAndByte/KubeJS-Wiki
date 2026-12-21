---
title: Read a recipe key role
topic_id: core.server.recipe-shape-key-role
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-key-role.example
section: Server scripts
related:
  - core.server.recipe-shape-override
  - core.server.recipe-shape-type
  - core.server.register-a-recipe-schema
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`key.role.name()` looks up the role of one field by its key.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info('recipe-shape-key-role ' + source.getKey('category').role.name())
})
```

## What it does

The category key has the role `OTHER`.
