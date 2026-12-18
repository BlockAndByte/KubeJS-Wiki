---
title: Match any of several recipe filters
topic_id: core.server.match-any-recipe-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.match-any-recipe-filter.example
section: Server scripts
related:
  - core.server.filter-recipes-by-output
  - core.server.filter-recipes-by-type
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `or` with a list of alternative filters.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ or: [{ id: 'minecraft:glass' }, { id: 'minecraft:stone' }] }))
})
```

## What it does

Logs `2`. Either the glass recipe or the stone recipe matches. Two absent IDs yield `0`.
