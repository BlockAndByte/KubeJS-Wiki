---
title: Read a recipe’s type ID
topic_id: core.server.guide-matches-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-type.example
section: Server scripts
related:
  - core.server.guide-matches-key
  - core.server.guide-matches-time
  - core.server.recipe-ensure-id
  - core.server.guide-matches-ops
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.getType().toString()` gives the recipe type ID, shared by recipes of the same type.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Read a recipes type ID = ' + recipe.getType().toString())
})
```

## What it does

The glass recipe’s type is `minecraft:smelting`.

The vanilla raw iron and raw copper smelting recipes also return `minecraft:smelting`. [Read their cooking time](guide-matches-time.md).
