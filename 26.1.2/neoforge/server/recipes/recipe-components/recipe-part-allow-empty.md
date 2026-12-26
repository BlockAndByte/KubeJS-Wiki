---
title: Inspect the empty-list rule
topic_id: core.server.recipe-part-allow-empty
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-allow-empty.example
section: Server scripts
related:
  - core.server.recipe-part-conditional-flag
  - core.server.recipe-part-self
  - core.server.recipe-part-list-type
  - core.server.recipe-part-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asList().allowEmpty()`

Checks whether an empty list is permitted.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-allow-empty ' + ingredient.asList().allowEmpty())
})
```

## What it does

The list component reports that empty lists are disallowed.
