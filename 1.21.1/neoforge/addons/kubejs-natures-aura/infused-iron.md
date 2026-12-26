---
title: "Infuse iron at a natural altar"
topic_id: addon.kubejs-natures-aura.infused-iron
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-natures-aura.infused-iron.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/server_scripts/kubejs-natures-aura_infused-iron.js`. Restart Minecraft.

## Syntax

`event.recipes.naturesaura.altar(output, input, aura, time).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'naturesaura:infused_iron'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:iron_ingot'` | Ingredient to process. |
| `aura` | `15000` | Aura consumed by the altar recipe. |
| `time` | `80` | Time required for the altar to finish processing. |
| `id` | `'kubejs:altar/infused_iron'` | Recipe ID used to look up or replace this recipe. |

`altar(output, input, aura, time)` sets the cost in aura and the duration in game ticks.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'naturesaura:altar/infused_iron' })
	// Set the infused iron output, iron ingot input, aura cost of 15,000 and duration of 80 ticks.
	event.recipes.naturesaura.altar('naturesaura:infused_iron', 'minecraft:iron_ingot', 15000, 80).id('kubejs:altar/infused_iron')
})
```

## What it does

The replacement altar recipe registered an iron ingot as input and infused iron as output at a cost of 15,000 aura over 80 ticks.
