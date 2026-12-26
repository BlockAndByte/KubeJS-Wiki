---
title: "Recreate compressed iron crafting"
topic_id: addon.kubejs-pneumaticcraft.iron
kind: guide
addon_id: kubejs-pneumaticcraft
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-pneumaticcraft.iron.example1
---

Requires [KubeJS PneumaticCraft 201.0.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-pneumaticcraft/files/8973756).

`kubejs/server_scripts/kubejs-pneumaticcraft_iron.js`

## Syntax

`event.recipes.pneumaticcraft.explosion_crafting(outputs, input, lossRate).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `outputs` | `['pneumaticcraft:ingot_iron_compressed']` | Results produced by the recipe. |
| `input` | `'#forge:ingots/iron'` | Ingredient to process. |
| `lossRate` | `20` | Percentage chance of losing output during explosion crafting. |
| `id` | `'kubejs:iron'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.pneumaticcraft.explosion_crafting(outputs, input, lossRate)` takes a list of results, an iron ingot tag and a loss rate of 20 percent.

## Example

```javascript
// Recreate the compressed iron ingot recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe.
	event.remove({ id: 'pneumaticcraft:explosion_crafting/compressed_iron_ingot' })
	// Produce compressed iron from an iron ingot with a 20 percent loss rate.
	event.recipes.pneumaticcraft.explosion_crafting(['pneumaticcraft:ingot_iron_compressed'], '#forge:ingots/iron', 20).id('kubejs:iron')
})
```

## What it does

The original compressed iron recipe was removed and `kubejs:iron` loaded. The loss rate comes from the shipped recipe.
