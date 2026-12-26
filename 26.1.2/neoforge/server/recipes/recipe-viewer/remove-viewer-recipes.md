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

## Syntax

`event.removeFromCategory(category, ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'minecraft:crafting'` | Viewer category to edit. |
| `ids` | `['minecraft:diamond_pickaxe']` | Identifiers to remove from that category. |

`event.remove(ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ids` | `['minecraft:stick']` | Identifiers of the entries to remove. |

`RecipeViewerEvents.removeRecipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeRecipes` fires. |

`event.removeFromCategory(category, ids)` targets one category. `event.remove(ids)` requests removal across categories.

`event.removeFromCategory('minecraft:crafting', ['minecraft:diamond_pickaxe'])` Category, entries to remove.

## Example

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
