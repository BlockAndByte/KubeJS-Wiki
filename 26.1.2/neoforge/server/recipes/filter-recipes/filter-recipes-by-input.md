---
title: Filter recipes by input
topic_id: core.server.filter-recipes-by-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-recipes-by-input.example
section: Server scripts
related:
  - core.server.guide-matches-input-sand
  - core.server.filter-recipe-ids-by-pattern
  - core.server.filter-recipes-by-output
  - core.server.filter-recipes-by-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Add `input` to match a recipe that accepts the given ingredient.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:stone', input: 'minecraft:cobblestone' }` | Limits which entries the call affects. |

`input` selects a required ingredient.

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:stone', input: 'minecraft:cobblestone' }))
})
```

## What it does

Logs `1` for the stone recipe with cobblestone as input. Gravel gives `0` for the same ID.
