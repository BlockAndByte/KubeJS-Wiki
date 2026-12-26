---
title: Count recipes that match a filter
check_scope: Recipe count
topic_id: core.server.count-recipes
kind: guide
checked_kubejs: 26.1.2-8.0.8
limitation: The 8.0.9 follow-up covered event priority at startup and reload. The count shown here comes from 8.0.8.
folders:
  - server_scripts
examples:
  - core.server.count-recipes.example
section: Server scripts
related:
  - core.server.contains-recipe
  - core.server.find-recipe-ids
  - core.server.find-recipes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

`event.countRecipes(filter)` returns the number of recipes matched by the filter.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass' }` | Limits which entries the call affects. |

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass' }))
})
```

## What it does

Writes the number of recipes matching the vanilla glass recipe ID to the server log. An unmatched filter has a count of `0`.

## KubeJS 26.1.2-8.0.9

The recipe handler runs at low priority. It saw a normal-priority NeoForge listener’s added and changed recipes both at startup and after reload. The script could remove the added recipe and replace the changed one.
