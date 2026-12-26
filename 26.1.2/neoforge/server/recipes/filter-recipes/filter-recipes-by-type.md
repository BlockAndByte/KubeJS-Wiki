---
title: Filter recipes by type
topic_id: core.server.filter-recipes-by-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-recipes-by-type.example
section: Server scripts
related:
  - core.server.filter-recipes-by-input
  - core.server.filter-recipes-by-output
  - core.server.match-any-recipe-filter
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Add `type` to match a recipe serializer. Both the ID and type must match.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass', type: 'minecraft:smelting' }` | Limits which entries the call affects. |

`type` narrows the match by serializer ID.

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass', type: 'minecraft:smelting' }))
})
```

## What it does

Logs `1` for the glass smelting recipe. A blasting type filter for that same ID gives `0`.
