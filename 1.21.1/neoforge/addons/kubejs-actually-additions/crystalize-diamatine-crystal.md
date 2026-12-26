---
title: "Convert diamonds to Diamatine Crystals"
topic_id: addon.kubejs-actually-additions.crystalize-diamatine-crystal
kind: guide
addon_id: kubejs-actually-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-actually-additions.crystalize-diamatine-crystal.example1
---

Requires [KubeJS Actually Additions 1.21.1-0.4.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-actually-additions_crystalize-diamatine-crystal.js`. Restart Minecraft.

## Syntax

`event.recipes.actuallyadditions.laser(output, input, energy).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'actuallyadditions:diamatine_crystal'` | Item or stack produced by the recipe. |
| `input` | `'#c:gems/diamond'` | Ingredient to process. |
| `energy` | `60` | Energy required for the operation. |
| `id` | `'kubejs:laser/crystalize_diamatine_crystal'` | Recipe ID used to look up or replace this recipe. |

`laser(output, input, energy)` accepts an item tag as the second argument.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'actuallyadditions:laser/crystalize_diamatine_crystal' })
	// Set the Diamatine Crystal output, diamond ingredient tag and energy cost of 60.
	event.recipes.actuallyadditions.laser('actuallyadditions:diamatine_crystal', '#c:gems/diamond', 60).id('kubejs:laser/crystalize_diamatine_crystal')
})
```

## What it does

The replacement recipe registered the diamond tag as input, a Diamatine Crystal as output and 60 as the energy cost.
