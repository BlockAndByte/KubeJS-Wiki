---
title: "Recreate the bone crusher recipe"
topic_id: addon.kubejs-immersive-engineering-unofficial.crusher
kind: guide
addon_id: kubejs-immersive-engineering-unofficial
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-immersive-engineering-unofficial.crusher.example1
---

Requires [KubeJS Immersive Engineering (Unofficial) 2001.5.29-build.23](https://www.curseforge.com/minecraft/mc-mods/kubejs-immersive-engineering-unofficial/files/6593605).

`kubejs/server_scripts/kubejs-immersive-engineering-unofficial_crusher.js`

## Syntax

`event.recipes.immersiveengineering.crusher(output, input, secondaryOutputs, energy).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'6x minecraft:bone_meal'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:bone'` | Ingredient to process. |
| `secondaryOutputs` | `[]` | Additional possible results of crushing the input. |
| `energy` | `1600` | Energy required for the operation. |
| `id` | `'kubejs:crush_bone'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.immersiveengineering.crusher(output, input, secondaryOutputs, energy)` takes the primary result first. Use `[]` for no extra drops and `1600` for the energy cost.

## Example

```javascript
// Recreate the Immersive Engineering bone recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe by its ID.
	event.remove({ id: 'immersiveengineering:crusher/bone_meal' })
	// Set the output to six bone meal, the input to one bone, the secondary outputs to none and the energy cost to 1,600.
	event.recipes.immersiveengineering.crusher('6x minecraft:bone_meal', 'minecraft:bone', [], 1600).id('kubejs:crush_bone')
})
```

## What it does

Replaces the original Immersive Engineering recipe with a new ID. The registered crusher input accepts a bone and the primary output is six bone meal. Keep the empty list before the energy cost to specify no secondary outputs.
