---
title: Remove a recipe viewer category
topic_id: core.server.remove-viewer-category
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-viewer-category.example
section: Server scripts
related:
  - core.client.jei-hide-recipes
  - core.client.jei-item-entries
  - core.server.remove-viewer-entry
  - core.server.remove-viewer-recipes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle RecipeViewerEvents.removeCategories with the callback below.
RecipeViewerEvents.removeCategories(event => event.remove(['minecraft:smelting']))
```

## What it does

Sends `minecraft:smelting` as a category removal request. This targets the viewer. To change what a furnace can cook, [remove the recipe](../change-recipes/remove-recipe.md).
