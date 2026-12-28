---
title: "Require two kinds of crystal at the arcane workbench"
topic_id: addon.kubethaum.bench-crystals
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-crystals.example1
---

Use this recipe alone. Leave the wand slot empty and place one clay ball in the workbench. Try one Aer crystal with one Ignis, then add another Aer.

Save this in `kubejs/server_scripts/bench-crystals.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:arcane_workbench_shapeless', ingredients: [{ item: 'minecraft:clay_ball' }], crystals: [ { aspect: 'thaumaturge:aer', amount: 2 }, { aspect: 'thaumaturge:ignis', amount: 1 } ], vis: 7, result: { id: 'minecraft:brick', count: 2 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:arcane_workbench_shapeless',
    ingredients: [{ item: 'minecraft:clay_ball' }],
    crystals: [
      { aspect: 'thaumaturge:aer', amount: 2 },
      { aspect: 'thaumaturge:ignis', amount: 1 }
    ],
    vis: 7,
    result: { id: 'minecraft:brick', count: 2 }
  }).id('kubejs:arcane/crystal_bricks')
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. With one Aer the output stayed empty. With two Aer and one Ignis, taking the two bricks consumed the three crystals and the clay ball.
