---
title: "Craft two bricks at an arcane workbench"
topic_id: addon.kubethaum.bench-brick
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-brick.example1
---

Place one clay ball in an arcane workbench with enough aura nearby. Leave the wand slot empty. Take the result from the output slot.

Save this in `kubejs/server_scripts/bench-brick.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:arcane_workbench_shapeless', ingredients: [{ item: 'minecraft:clay_ball' }], crystals: [], vis: 7, result: { id: 'minecraft:brick', count: 2 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:arcane_workbench_shapeless',
    ingredients: [{ item: 'minecraft:clay_ball' }],
    crystals: [],
    vis: 7,
    result: { id: 'minecraft:brick', count: 2 }
  }).id('kubejs:arcane/clay_bricks')
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. The cost callback ran three times for one craft, including twice before the click. Avoid granting rewards in a cost callback. Taking the output consumed one clay ball and placed two bricks on the cursor. The workbench used the aura payment path.
