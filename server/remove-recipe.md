---
layout: wiki
title: "Remove a recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Remove one recipe by ID with `event.remove({ id: ... })`. This example removes the wooden shovel recipe.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Remove the entries matching this filter.
	event.remove({ id: 'minecraft:wooden_shovel' })
})
```

## What it does

Removes the vanilla wooden shovel recipe by ID. The wooden pickaxe recipe is still available.
