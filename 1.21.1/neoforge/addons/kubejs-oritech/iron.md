---
title: "Grind iron ingots into dust"
topic_id: addon.kubejs-oritech.iron
kind: guide
addon_id: kubejs-oritech
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.iron.example1
---

Requires [KubeJS Oritech 1.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-oritech_iron.js`. Restart Minecraft.

## Syntax

`event.recipes.oritech.grinder(results, ingredients, time).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `results` | `['oritech:iron_dust']` | Items produced by grinding. |
| `ingredients` | `['#c:ingots/iron']` | Ingredients consumed by the recipe. |
| `time` | `40` | Time required to finish grinding. |
| `id` | `'kubejs:grinder/dust/iron'` | Recipe ID used to look up or replace this recipe. |

`grinder(results, ingredients, time)` accepts two arrays followed by the duration in ticks.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'oritech:grinder/dust/iron' })
	// Specify the iron dust outputs, iron ingot inputs and processing time of 40 ticks.
	event.recipes.oritech.grinder(['oritech:iron_dust'], ['#c:ingots/iron'], 40).id('kubejs:grinder/dust/iron')
})
```

## What it does

The registered grinder recipe produced iron dust from the iron ingot tag with a processing time of 40 ticks.
