---
title: Check built-in recipe viewer support
topic_id: core.planned.built-in-mod-support
kind: guide
folders:
  - client_scripts
examples:
  - core.planned.built-in-mod-support.example
section: Client scripts
script_folder: client
related:
  - core.client.jei-hide-category
  - core.client.jei-hide-recipes
  - core.server.remove-viewer-category
---

**Folder** [`kubejs/client_scripts/`](../client/index.md)

Core KubeJS can change JEI without KubeJEI. Use this example with JEI installed and REI disabled.

```javascript
// Change the categories shown by JEI
RecipeViewerEvents.removeCategories(event => {
	// Hide the furnace category
	event.remove(['minecraft:smelting'])
})
```

## What it does

Core KubeJS hides the smelting category while crafting and blasting stay available. It also supports item entries and information pages. In separate checks, Jade, Mod Name Tooltip and REI used a custom mod name. The REI name check does not establish support for recipe filtering.
