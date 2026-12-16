---
layout: wiki
title: "Remove recipes from a viewer"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle RecipeViewerEvents.removeRecipes with the callback below.
RecipeViewerEvents.removeRecipes(event => {
	// Remove the entries matching this filter.
	event.remove(['minecraft:stick'])
	// Remove from category using the values below.
	event.removeFromCategory('minecraft:crafting', ['minecraft:diamond_pickaxe'])
})
```

## What it does

Sends the stick recipe ID in the global removal list and the diamond pickaxe recipe ID only under `minecraft:crafting`. Use the category ID recognized by your viewer.
