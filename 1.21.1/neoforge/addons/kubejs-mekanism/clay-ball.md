---
title: "Enrich a clay block"
topic_id: addon.kubejs-mekanism.clay-ball
kind: guide
addon_id: kubejs-mekanism
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-mekanism.clay-ball.example1
---

Requires [KubeJS Mekanism 2101.1.7-build.18](overview.md).

Save this in `kubejs/server_scripts/kubejs-mekanism_clay-ball.js`. Restart Minecraft.

## Syntax

`event.recipes.mekanism.enriching(output, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:clay_ball'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:clay'` | Ingredient to process. |
| `id` | `'kubejs:enriching/clay_ball'` | Recipe ID used to look up or replace this recipe. |

`enriching(output, input)` takes an item stack and the ingredient to process. The `4x` prefix sets the output count.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'mekanism:enriching/clay_ball' })
	// Produce four clay balls from one clay block.
	event.recipes.mekanism.enriching('4x minecraft:clay_ball', 'minecraft:clay').id('kubejs:enriching/clay_ball')
})
```

## What it does

The replacement enrichment recipe used clay as input and had a result of four clay balls.
