---
title: "Require a book for a seven-vis craft"
topic_id: addon.kubethaum.bench-pass
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-pass.example1
---

Install the [clay brick recipe](bench-brick.md). With enough nearby aura, try taking the bricks first with an empty off hand and then with a book in that hand. This rule applies to every aura-paid recipe costing seven vis.

Save this in `kubejs/server_scripts/bench-pass.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setAffordable(affordable)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `affordable` | `false` | Whether the craft is affordable. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (event.isPaidFromWand() || event.getAuraVis() !== 7) return
  if (event.getEntity().getOffhandItem().id !== 'minecraft:book') {
    event.setAffordable(false)
  }
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. The output slot was empty until the book was equipped and the workbench refreshed. The first click left the clay ball in the workbench. With a book in the off hand, the second click consumed the clay ball and put two bricks on the cursor.
