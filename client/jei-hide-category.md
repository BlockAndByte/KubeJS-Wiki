---
layout: wiki
title: "Hide a recipe category in JEI"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

With JEI installed, hide a whole category at once. These examples use core KubeJS without the KubeJEI addon.

```javascript
// Choose the categories to hide
RecipeViewerEvents.removeCategories(event => {
	// Hide furnace smelting
	event.remove(['minecraft:smelting'])
})
```

## What it does

JEI omits smelting and keeps blasting and crafting.
