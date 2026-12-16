---
layout: wiki
title: "Count matching recipes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

`event.countRecipes(filter)` returns the number of recipes matched by the filter.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass' }))
})
```

## What it does

Writes the number of recipes matching the vanilla glass recipe ID to the server log. An unmatched filter has a count of `0`.
