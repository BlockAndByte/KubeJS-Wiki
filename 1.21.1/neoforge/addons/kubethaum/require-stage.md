---
title: "Require a particular research stage"
topic_id: addon.kubethaum.require-stage
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.require-stage.example1
---

Set a stage requirement on a recipe after assigning its ID.

Save this in `kubejs/server_scripts/require-stage.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:diorite' }, aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }], result: { id: 'minecraft:clay_ball', count: 1 } }` | Recipe definition, including its type and output. |

`Thaumaturge.requireResearch(recipe, entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `recipe` | Recipe receiving the condition. |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

## Example

```javascript
ServerEvents.recipes(event => {
  let recipe = event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:diorite' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }],
    result: { id: 'minecraft:clay_ball', count: 1 }
  }).id('kubejs:crucible/diorite')
  // Restrict this recipe to the specified stage.
  Thaumaturge.requireResearch(recipe, 'thaumaturge:hedge_alchemy', 2)
})
```

## What it does

The diorite recipe carried a positive Hedge Alchemy requirement with stage 2.

The test inspected the loaded recipe. It did not check player access during crafting.
