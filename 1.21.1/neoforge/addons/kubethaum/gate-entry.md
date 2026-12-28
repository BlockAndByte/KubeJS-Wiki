---
title: "Create a research condition without a stage"
topic_id: addon.kubethaum.gate-entry
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.gate-entry.example1
---

Supply the research condition in the custom recipe data.

Save this in `kubejs/server_scripts/gate-entry.js`. Open a test world to load it.

## Syntax

`Thaumaturge.gate(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:tuff' }, aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }], research: gate, result: { id: 'minecraft:clay_ball', count: 1 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Prepare the requirement before creating the recipe.
  let gate = Thaumaturge.gate('thaumaturge:hedge_alchemy')
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:tuff' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 4 }],
    research: gate,
    result: { id: 'minecraft:clay_ball', count: 1 }
  }).id('kubejs:crucible/tuff')
})
```

## What it does

The recipe manager reported an entry condition with no stage for Hedge Alchemy. This checks the stored condition before any player tries to craft.

The test inspected the loaded recipe. It did not check player access during crafting.
