---
title: "Waive an unaffordable arcane workbench cost"
topic_id: addon.kubethaum.bench-waiver
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-waiver.example1
---

Install the [expensive brick recipe](bench-expensive.md). Use a workbench with less than 1,000 aura and no wand. Put a book in your off hand before placing the clay ball. This rule waives every matching aura cost.

Save this in `kubejs/server_scripts/bench-waiver.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (event.isPaidFromWand() || event.getAuraVis() !== 1000) return
  if (event.getEntity().getOffhandItem().id === 'minecraft:book') event.free()
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. Without a book the output stayed empty. With the book the player took two bricks and consumed one clay ball.
