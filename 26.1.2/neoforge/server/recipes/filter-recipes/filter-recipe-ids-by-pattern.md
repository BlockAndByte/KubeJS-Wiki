---
title: Filter recipe IDs by pattern
topic_id: core.server.filter-recipe-ids-by-pattern
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-recipe-ids-by-pattern.example
section: Server scripts
related:
  - core.server.exclude-recipe-matches
  - core.server.guide-matches-input-sand
  - core.server.filter-recipes-by-input
  - core.server.filter-recipes-by-output
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Pass a JavaScript regular expression as the value of `id`.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: /^minecraft:glass$/ }` | Limits which entries the call affects. |

`id` accepts a regular expression. Use anchors to match the whole identifier.

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: /^minecraft:glass$/ }))
})
```

## What it does

Logs `1`. The start and end anchors make the pattern match the exact `minecraft:glass` ID.
