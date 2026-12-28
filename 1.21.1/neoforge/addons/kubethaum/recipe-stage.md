---
title: "Set research on the recipe builder"
topic_id: addon.kubethaum.recipe-stage
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.recipe-stage.example1
---

Use the recipe builder to set a research condition.

Save this in `kubejs/server_scripts/recipe-stage.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:calcite' }, aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }], result: { id: 'minecraft:clay_ball', count: 1 } }` | Recipe definition, including its type and output. |

`recipe.research(entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

## Example

```javascript
ServerEvents.recipes(event => {
  let recipe = event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:calcite' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }],
    result: { id: 'minecraft:clay_ball', count: 1 }
  }).id('kubejs:crucible/calcite')
  // Assign stage 2 directly on the recipe.
  recipe.research('thaumaturge:hedge_alchemy', 2)
})
```

## What it does

The calcite recipe loaded with stage 2 of Hedge Alchemy.

The test inspected the loaded recipe. It did not check player access during crafting.
