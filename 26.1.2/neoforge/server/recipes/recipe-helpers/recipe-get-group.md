---
title: Read the recipe group
topic_id: core.server.recipe-get-group
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-get-group.example
section: Server scripts
related:
  - core.server.recipe-original-json
  - core.server.recipe-original-result
  - core.server.recipe-type-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.getGroup()`

Reads the recipe group. An empty string means no group name was supplied here.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-get-group ' + (recipe.getGroup() === ''))
})
```

## What it does

The glass recipe’s group is the empty string. The comparison prints `true`.
