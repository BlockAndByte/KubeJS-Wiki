---
title: "Recreate the iron rod recipe"
topic_id: addon.kubejs-cca.rods
kind: guide
addon_id: kubejs-cca
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-cca.rods.example1
---

Requires [KubeJS Create Crafts & Additions 1.20.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-cca/files/6798970).

`kubejs/server_scripts/kubejs-cca_rods.js`

The working setup included Create 6.0.8, Create Crafts & Additions 1.3.3, KubeJS Create, KubeJS Create Crafts & Additions and JEI. Keep the KubeJS integration installed. The rolling recipe failed to build without it.

## Syntax

`event.recipes.createaddition.rolling(input, output).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `'#forge:ingots/iron'` | Ingredient to process. |
| `output` | `'2x createaddition:iron_rod'` | Item or stack produced by the recipe. |
| `id` | `'kubejs:rods'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.createaddition.rolling(input, output)` takes an iron ingot from the Forge tag and produces two iron rods.

## Example

```javascript
// Recreate the rolling mill recipe for iron rods.
ServerEvents.recipes(event => {
	// Remove the original recipe.
	event.remove({ id: 'createaddition:rolling/iron_ingot' })
	// Use one iron ingot as the input and two iron rods as the output.
	event.recipes.createaddition.rolling('#forge:ingots/iron', '2x createaddition:iron_rod').id('kubejs:rods')
})
```

## What it does

Replaces the original rolling mill recipe with `kubejs:rods`. The recipe manager contained the new ID and the old ID was absent.
