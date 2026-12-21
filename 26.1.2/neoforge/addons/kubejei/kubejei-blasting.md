---
title: Hide blasting recipes in JEI
topic_id: addon.kubejei.kubejei-blasting
kind: guide
addon_id: kubejei
folders:
  - client_scripts
examples:
  - addon.kubejei.kubejei-blasting.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Use KubeJEI to hide the recipes shown for a blast furnace.

## Syntax

`KubeJEIEvents.denyRecipe(callback)`

Runs when `KubeJEIEvents.denyRecipe` fires.

`event.denyAllInCategory(types.BLASTING.getUid())` Skip every recipe in the blasting category

## Example

```javascript
// Get the recipe types that JEI uses
const types = Java.loadClass('mezz.jei.api.constants.RecipeTypes')
// Filter the recipes JEI registers
KubeJEIEvents.denyRecipe(event => {
	// Skip every recipe in the blasting category
	event.denyAllInCategory(types.BLASTING.getUid())
})
```

## What it does

JEI no longer lists blasting recipes. Smelting and smoking recipes remain available in the viewer.

## Issues

> In KubeJEI 26.1.2-2.0.0, `denyById` left the torch visible. It compares an identifier with the recipe’s resource key, so the match fails. Both `denyCustom` forms matched individual recipes. When any recipe in the group passed the filter, the addon sent JEI the original list, including the denied recipes. Blocking the entire blasting category worked. A later crafting lookup still contained the torch, the crafting table matched by the custom predicate and the unfiltered diamond pickaxe.
