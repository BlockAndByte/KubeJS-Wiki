---
layout: wiki
title: "Exclude recipes with a filter"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `not` to exclude recipes that satisfy a nested filter.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass', not: { type: 'minecraft:blasting' } }))
})
```

## What it does

Logs `1` because the glass recipe is a smelting recipe. Changing the excluded type to smelting makes the count `0`.
