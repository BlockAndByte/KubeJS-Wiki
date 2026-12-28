---
title: "Require research on a crucible recipe"
topic_id: addon.kubethaum.require-entry
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.require-entry.example1
---

Gate the granite recipe on Hedge Alchemy.

Save this in `kubejs/server_scripts/require-entry.js`. Open a test world to load it.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:granite' }, aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }], result: { id: 'minecraft:clay_ball', count: 1 } }` | Recipe definition, including its type and output. |

`Thaumaturge.requireResearch(recipe, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `recipe` | Recipe receiving the condition. |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |

## Example

```javascript
ServerEvents.recipes(event => {
  let recipe = event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:granite' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }],
    result: { id: 'minecraft:clay_ball', count: 1 }
  }).id('kubejs:crucible/granite')
  // Set the entry requirement on this recipe.
  Thaumaturge.requireResearch(recipe, 'thaumaturge:hedge_alchemy')
})
```

## What it does

The loaded recipe had a positive Hedge Alchemy condition with no stage specified.

The test inspected the loaded recipe. It did not check player access during crafting.
