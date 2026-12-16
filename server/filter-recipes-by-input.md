---
layout: wiki
title: "Filter recipes by input"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Add `input` to match a recipe that accepts the given ingredient.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:stone', input: 'minecraft:cobblestone' }))
})
```

## What it does

Logs `1` for the stone recipe with cobblestone as input. Gravel gives `0` for the same ID.
