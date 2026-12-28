---
title: "Turn two clay balls into bricks in a row"
topic_id: addon.kubethaum.bench-pair
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-pair.example1
---

Put two clay balls side by side in an arcane workbench. Leave the wand slot empty and have seven vis available nearby.

Save this in `kubejs/server_scripts/bench-pair.js`. Open a test world to load it.

## Syntax

`event.recipes.thaumaturge.arcane_workbench_shaped(outputItem, grid, symbols, visCost, crystalCost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `outputItem` | `'minecraft:brick'` | Item made by the recipe. |
| `grid` | `['CC']` | One row with two adjacent occupied slots. |
| `symbols` | `{ C: 'minecraft:clay_ball' }` | Ingredient for each C in the pattern. |
| `visCost` | `7` | Vis required per craft. |
| `crystalCost` | `{}` | No aspect crystals required. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Two adjacent clay balls cost seven vis and no crystals.
  event.recipes.thaumaturge.arcane_workbench_shaped(
    'minecraft:brick',
    ['CC'],
    { C: 'minecraft:clay_ball' },
    7,
    {}
  )
    .id('kubejs:clay_pair')
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. A single clay ball left the output empty. Adding its neighbor showed a brick. Taking it consumed both inputs.

## Issues

In KubeThaum 1.4 both shaped and shapeless arcane workbench builders rejected `.showNotification(false)`. Leave it off when using this recipe.
