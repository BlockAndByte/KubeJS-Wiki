---
title: "Edit the requirements of a research stage"
topic_id: addon.kubethaum.stage-edit
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.stage-edit.example1
---

Change the first stage of Hedge Alchemy while keeping the remaining stages.

Save this in `kubejs/server_scripts/stage-edit.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`stage.obtainAny(items, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `['minecraft:stick', 'minecraft:bone']` | Alternative item IDs that satisfy this requirement. |
| `count` | `2` | Required quantity. |

`stage.craft(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:torch'` | Item ID. |
| `count` | `1` | Required quantity. |

`stage.requireKnowledge(type, category, units)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'observation'` | Kind of knowledge. |
| `category` | `'thaumaturge:basics'` | Research category ID. |
| `units` | `1` | Whole knowledge units. |

`stage.knowledge(type, category, units)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |
| `units` | `1` | Whole knowledge units. |

`stage.warp(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `1` | Warp assigned to this stage. |

`entry.editStage(index, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Zero-based stage position. |
| `callback` | `stage => { ... }` | Receives the object to configure. |

`event.edit(entry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `callback` | `entry => { ... }` | Receives the object to configure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  // Edit the entry in place.
  event.edit('thaumaturge:hedge_alchemy', entry => {
    // Select the first stage.
    entry.editStage(0, stage => {
      stage.clearCraft().clearObtain().clearRecipes()
      stage.clearRequiredKnowledge().clearRequiredResearch()
      // Accept either item toward the obtain requirement.
      stage.obtainAny(['minecraft:stick', 'minecraft:bone'], 2)
      // Require a crafted torch as well.
      stage.craft('minecraft:torch', 1)
      // Require one observation in Basics.
      stage.requireKnowledge('observation', 'thaumaturge:basics', 1)
      // Award one theory in Alchemy.
      stage.knowledge('theory', 'thaumaturge:alchemy', 1)
      stage.warp(1)
    })
  })
})
```

## What it does

The first stage loaded with one obtain rule, one craft rule, a knowledge requirement, a knowledge reward and one warp. Its recipe list was empty.
