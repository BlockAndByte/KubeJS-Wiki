---
title: Filter recipes by output
topic_id: core.server.filter-recipes-by-output
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-recipes-by-output.example
section: Server scripts
related:
  - core.server.filter-recipe-ids-by-pattern
  - core.server.filter-recipes-by-input
  - core.server.filter-recipes-by-type
  - core.server.match-any-recipe-filter
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Add `output` to match a recipe that produces the given item.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass', output: 'minecraft:glass' }` | Limits which entries the call affects. |

`output` selects the result.

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass', output: 'minecraft:glass' }))
})
```

## What it does

Logs `1` for the recipe that produces glass. A glass pane output filter gives `0` for the same ID.
