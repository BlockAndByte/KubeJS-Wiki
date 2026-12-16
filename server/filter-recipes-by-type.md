---
layout: wiki
title: "Filter recipes by type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Add `type` to match a recipe serializer. Both the ID and type must match.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info(event.countRecipes({ id: 'minecraft:glass', type: 'minecraft:smelting' }))
})
```

## What it does

Logs `1` for the glass smelting recipe. A blasting type filter for that same ID gives `0`.
