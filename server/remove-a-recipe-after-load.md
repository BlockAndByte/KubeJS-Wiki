---
layout: wiki
title: "Remove a recipe after loading"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ServerEvents.afterRecipes with the callback below.
ServerEvents.afterRecipes(event => {
	// Remove the entries matching this filter.
	event.remove({ id: 'minecraft:melon_seeds' })
})
```

## What it does

Removes the vanilla melon seed recipe after the recipe manager loads. The pumpkin seed recipe remains available.
