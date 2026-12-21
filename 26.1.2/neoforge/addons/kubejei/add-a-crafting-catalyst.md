---
title: Add a crafting catalyst
topic_id: addon.kubejei.add-a-crafting-catalyst
kind: guide
addon_id: kubejei
folders:
  - client_scripts
examples:
  - addon.kubejei.overview.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

## Syntax

In `KubeJEIEvents.registerRecipeCatalysts`, call `event.addItemCatalyst(stacks, categoryId)` with a list of stacks and the crafting category ID.

## Example

```javascript
// Load the RecipeTypes Java class.
const $RecipeTypes = Java.loadClass('mezz.jei.api.constants.RecipeTypes')

// Handle KubeJEIEvents.registerRecipeCatalysts with the callback below.
KubeJEIEvents.registerRecipeCatalysts(event => {
	// Add item catalyst using the values below.
	// Stacks, category ids.
	event.addItemCatalyst([Item.of('minecraft:diamond_hoe')], $RecipeTypes.CRAFTING.getUid())
})
```

## What it does

Shows the diamond hoe in the catalyst column beside JEI's crafting recipes.
