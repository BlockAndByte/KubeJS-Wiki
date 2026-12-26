---
title: Read the recipe serializer key
topic_id: core.server.recipe-type-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-type-key.example
section: Server scripts
related:
  - core.server.recipe-original-result
  - core.server.recipe-get-group
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.typeKey` identifies the serializer registry entry rather than the individual recipe.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-type-key ' + recipe.typeKey)
})
```

## What it does

Logs the resource key for `minecraft:smelting` in the recipe serializer registry.
