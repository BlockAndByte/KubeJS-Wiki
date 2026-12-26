---
title: "Smelt clear glass"
topic_id: addon.kubejs-enderio.clear-glass
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.clear-glass.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_clear-glass.js`. Restart Minecraft.

## Syntax

`event.recipes.enderio.alloy_smelting(output, input).energy(cost).experience(points).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'enderio:clear_glass'` | Item or stack produced by the recipe. |
| `input` | `'#c:glass_blocks/colorless'` | Ingredient to process. |
| `cost` | `3200` | Energy cost of the operation. |
| `points` | `0.3` | Experience points awarded. |
| `id` | `'kubejs:alloy_smelting/clear_glass'` | Recipe ID used to look up or replace this recipe. |

`alloy_smelting(output, input)` accepts a glass tag. Chain `energy(cost)` and `experience(points)` to set the processing cost and reward.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'enderio:alloy_smelting/clear_glass' })
	// Set clear glass as output and colorless glass as input, then set the energy cost and experience reward.
	event.recipes.enderio.alloy_smelting('enderio:clear_glass', '#c:glass_blocks/colorless').energy(3200).experience(0.3).id('kubejs:alloy_smelting/clear_glass')
})
```

## What it does

The replacement recipe registered the colorless glass tag and clear glass result with 3,200 energy and 0.3 experience.
