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

**Folder** [`kubejs/client_scripts/`](../../index.md)

Core KubeJS can change JEI without KubeJEI. Use this example with JEI installed and REI disabled.

## Syntax

`RecipeViewerEvents.removeCategories(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeCategories` fires. |

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `['minecraft:smelting']` | Limits which entries the call affects. |

`event.remove(['minecraft:smelting'])` Hide the furnace category

## Example

```javascript
// Change the categories shown by JEI
RecipeViewerEvents.removeCategories(event => {
	// Hide the furnace category
	event.remove(['minecraft:smelting'])
})
```

## What it does

With JEI installed, the KubeJS integration hides the smelting category while crafting and blasting stay available. It also supports item entries and information pages. In separate checks, Jade, Mod Name Tooltip and REI used a custom mod name. The REI name check does not establish support for recipe filtering.
