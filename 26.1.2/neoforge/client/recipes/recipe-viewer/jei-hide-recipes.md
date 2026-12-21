---
title: Hide crafting recipes in JEI
topic_id: core.client.jei-hide-recipes
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-hide-recipes.example
section: Client scripts
related:
  - core.server.group-viewer-entries
  - core.client.jei-hide-category
  - core.client.jei-item-entries
  - core.server.remove-viewer-category
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

With JEI installed, choose recipes by ID or narrow the search to a category. These examples use core KubeJS without the KubeJEI addon.

## Syntax

`event.removeFromCategory(category, ids)` limits hiding to one JEI category. Server recipes are unchanged.

`RecipeViewerEvents.removeRecipes(callback)`

Runs when `RecipeViewerEvents.removeRecipes` fires.

`event.remove(['minecraft:torch'])` Hide the torch recipe by ID

## Example

```javascript
// Choose which recipes JEI shows
RecipeViewerEvents.removeRecipes(event => {
	// Hide the torch recipe by ID
	event.remove(['minecraft:torch'])
	// Hide the diamond pickaxe in the crafting category
	// Category, entries to remove.
	event.removeFromCategory('minecraft:crafting', ['minecraft:diamond_pickaxe'])
})
```

## What it does

The torch and diamond pickaxe recipes disappear from the crafting list. The chest recipe stays visible. This changes the viewer. It does not disable crafting on the server.
