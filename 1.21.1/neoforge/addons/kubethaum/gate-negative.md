---
title: "Negate a stage condition"
topic_id: addon.kubethaum.gate-negative
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.gate-negative.example1
---

Supply the research condition in the custom recipe data.

Save this in `kubejs/server_scripts/gate-negative.js`. Open a test world to load it.

## Syntax

`Thaumaturge.gate(entry, stage, negate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |
| `negate` | `true` | True reverses the research condition. |

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:dripstone_block' }, aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }], research: gate, result: { id: 'minecraft:clay_ball', count: 1 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Prepare the requirement before creating the recipe.
  let gate = Thaumaturge.gate('thaumaturge:hedge_alchemy', 2, true)
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:dripstone_block' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }],
    research: gate,
    result: { id: 'minecraft:clay_ball', count: 1 }
  }).id('kubejs:crucible/dripstone_block')
})
```

## What it does

The recipe manager reported a negated stage 2 condition for Hedge Alchemy. This checks the stored condition before any player tries to craft.

The test inspected the loaded recipe. It did not check player access during crafting.
