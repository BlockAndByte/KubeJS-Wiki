---
title: "Recreate the blazing crystal recipe"
topic_id: addon.kubejs-powah.crystal
kind: guide
addon_id: kubejs-powah
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-powah.crystal.example1
---

Requires [KubeJS Powah 1.2.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-powah/files/4920550).

`kubejs/server_scripts/kubejs-powah_crystal.js`

## Syntax

`event.recipes.powah.energizing(inputs, output, energy).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `['minecraft:blaze_rod']` | Ingredients consumed by the recipe. |
| `output` | `'powah:crystal_blazing'` | Item or stack produced by the recipe. |
| `energy` | `90000` | Energy required for the operation. |
| `id` | `'kubejs:blazing_crystal'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.powah.energizing(inputs, output, energy)` uses a list containing one blaze rod to make one blazing crystal for 90,000 energy. Use only one version of this example because both integrations replace the same recipe ID.

## Example

```javascript
// Recreate the blaze rod recipe in the Energizing Orb.
ServerEvents.recipes(event => {
	// Remove the original recipe.
	event.remove({ id: 'powah:energizing/blazing_crystal_2' })
	// Use one blaze rod as input, one blazing crystal as output and 90,000 FE as the energy cost.
	event.recipes.powah.energizing(['minecraft:blaze_rod'], 'powah:crystal_blazing', 90000).id('kubejs:blazing_crystal')
})
```

## What it does

The original single-rod recipe was replaced by `kubejs:blazing_crystal` with Powah 5.0.11. This check used KubeJS Powah alone.
