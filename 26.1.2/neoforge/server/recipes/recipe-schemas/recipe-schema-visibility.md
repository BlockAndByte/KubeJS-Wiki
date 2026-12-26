---
title: Check schema visibility
topic_id: core.server.recipe-schema-visibility
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-visibility.example
section: Server scripts
related:
  - core.server.recipe-schema-generated
  - core.server.recipe-shape-functions
  - core.server.recipe-shape-key-write
  - core.server.recipe-shape-key-excluded
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`schema.hidden` reads the schema visibility flag. Recipe viewer visibility is a separate setting.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-visibility ' + recipe.schema.hidden)
})
```

## What it does

The smelting schema reports `false` for `isHidden()`.
