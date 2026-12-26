---
title: "Grind bones in a quern"
topic_id: addon.kubejs-tfc.bone-meal
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.bone-meal.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_bone-meal.js`. Restart Minecraft.

## Syntax

`event.recipes.tfc.quern(result, ingredient).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'3x minecraft:bone_meal'` | Item or stack produced by the recipe. |
| `ingredient` | `'minecraft:bone'` | Ingredient to match. |
| `id` | `'kubejs:quern/bone_meal'` | Recipe ID used to look up or replace this recipe. |

`quern(result, ingredient)` takes the output stack before the item to grind.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'tfc:quern/bone_meal' })
	// Grind one bone into three bone meal.
	event.recipes.tfc.quern('3x minecraft:bone_meal', 'minecraft:bone').id('kubejs:quern/bone_meal')
})
```

## What it does

The registered quern recipe converted one bone into three bone meal in its recipe data.
