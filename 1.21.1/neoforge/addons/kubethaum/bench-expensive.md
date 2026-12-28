---
title: "Test a high aura requirement"
topic_id: addon.kubethaum.bench-expensive
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-expensive.example1
---

Use this recipe alone, without the seven-vis clay recipe. Then try the [book waiver](bench-waiver.md).

Save this in `kubejs/server_scripts/bench-expensive.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:arcane_workbench_shapeless', ingredients: [{ item: 'minecraft:clay_ball' }], crystals: [], vis: 1000, result: { id: 'minecraft:brick', count: 2 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:arcane_workbench_shapeless',
    ingredients: [{ item: 'minecraft:clay_ball' }],
    crystals: [],
    vis: 1000,
    result: { id: 'minecraft:brick', count: 2 }
  }).id('kubejs:arcane/expensive_bricks')
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. A workbench below 1,000 aura showed no output without the waiver. With the waiver active the player could take the bricks.
