---
title: Read the original recipe JSON
topic_id: core.server.recipe-original-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-original-json.example
section: Server scripts
related:
  - core.server.recipe-original-ingredients
  - core.server.recipe-original
  - core.server.recipe-original-result
  - core.server.recipe-get-group
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.originalJson.get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'type'` | Selects the entry to read. |

`recipe.originalJson.get('type').asString` reads the type from the original JSON.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original-json ' + recipe.originalJson.get('type').asString)
})
```

## What it does

The original JSON stores `minecraft:smelting` in its `type` field.
