---
title: Hide a recipe category in JEI
topic_id: core.client.jei-hide-category
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-hide-category.example
section: Client scripts
related:
  - core.client.jei-item-subtypes
  - core.server.group-viewer-entries
  - core.client.jei-hide-recipes
  - core.client.jei-item-entries
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

With JEI installed, hide a whole category at once. These examples use core KubeJS without the KubeJEI addon.

## Syntax

`RecipeViewerEvents.removeCategories(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeCategories` fires. |

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `['minecraft:smelting']` | Limits which entries the call affects. |

`event.remove(['minecraft:smelting'])` Hide furnace smelting

## Example

```javascript
// Choose the categories to hide
RecipeViewerEvents.removeCategories(event => {
	// Hide furnace smelting
	event.remove(['minecraft:smelting'])
})
```

## What it does

JEI omits smelting and keeps blasting and crafting.
