---
title: "Adjust a crucible aspect cost"
topic_id: addon.kubethaum.aspect-cost
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.aspect-cost.example1
---

Add another aspect and double the combined cost.

Save this in `kubejs/server_scripts/aspect-cost.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:andesite' }, aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }], result: { id: 'minecraft:clay_ball', count: 1 } }` | Recipe definition, including its type and output. |

`recipe.aspect(aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspect` | `'thaumaturge:terra'` | Aspect ID to use. |
| `amount` | `2` | Aspect units to add. |

`recipe.scaleAspects(factor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `factor` | `2` | Multiplier for all aspect amounts. |

`recipe.research(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |

## Example

```javascript
ServerEvents.recipes(event => {
  let recipe = event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:andesite' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }],
    result: { id: 'minecraft:clay_ball', count: 1 }
  }).id('kubejs:crucible/andesite')
  // Add two Terra to the original four Aqua.
  recipe.aspect('thaumaturge:terra', 2)
  recipe.scaleAspects(2)
  recipe.research('thaumaturge:hedge_alchemy')
})
```

## What it does

The loaded recipe contained eight Aqua and four Terra. The Hedge Alchemy requirement had no explicit stage.

The test inspected the loaded recipe. It did not check player access during crafting.
