---
title: Remove recipes from a viewer
topic_id: core.server.remove-viewer-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-viewer-recipes.example
section: Server scripts
related:
  - core.server.remove-viewer-category
  - core.server.remove-viewer-entry
  - core.server.remove-viewer-entry-completely
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle RecipeViewerEvents.removeRecipes with the callback below.
RecipeViewerEvents.removeRecipes(event => {
	// Remove the entries matching this filter.
	event.remove(['minecraft:stick'])
	// Remove from category using the values below.
	// Category, entries to remove.
	event.removeFromCategory('minecraft:crafting', ['minecraft:diamond_pickaxe'])
})
```

## What it does

Sends the stick recipe ID in the global removal list and the diamond pickaxe recipe ID only under `minecraft:crafting`. Use the category ID recognized by your viewer.
