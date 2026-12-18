---
title: Check whether a recipe exists
topic_id: core.server.contains-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.contains-recipe.example
section: Server scripts
related:
  - core.server.count-recipes
  - core.server.find-recipe-ids
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

`event.containsRecipe(filter)` returns a boolean for the supplied filter.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.containsRecipe({ id: 'minecraft:glass' }))
})
```

## What it does

Writes whether the vanilla glass recipe exists to the server log. If the ID is absent, the result is `false`.
