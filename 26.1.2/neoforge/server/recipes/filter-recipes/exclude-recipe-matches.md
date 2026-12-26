---
title: Exclude recipes with a filter
topic_id: core.server.exclude-recipe-matches
kind: guide
folders:
  - server_scripts
examples:
  - core.server.exclude-recipe-matches.example
section: Server scripts
related:
  - core.server.guide-matches-input-sand
  - core.server.filter-recipe-ids-by-pattern
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `not` to exclude recipes that satisfy a nested filter.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass', not: { type: 'minecraft:blasting' } }` | Limits which entries the call affects. |

`not` excludes matches for the nested filter.

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass', not: { type: 'minecraft:blasting' } }))
})
```

## What it does

Logs `1` because the glass recipe is a smelting recipe. Changing the excluded type to smelting makes the count `0`.
