---
layout: wiki
title: "Hide crafting recipes in JEI"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

With JEI installed, choose recipes by ID or narrow the search to a category. These examples use core KubeJS without the KubeJEI addon.

```javascript
// Choose which recipes JEI shows
RecipeViewerEvents.removeRecipes(event => {
	// Hide the torch recipe by ID
	event.remove(['minecraft:torch'])
	// Hide the diamond pickaxe in the crafting category
	event.removeFromCategory('minecraft:crafting', ['minecraft:diamond_pickaxe'])
})
```

## What it does

The torch and diamond pickaxe recipes disappear from the crafting list. The chest recipe stays visible. This changes the viewer. It does not disable crafting on the server.
