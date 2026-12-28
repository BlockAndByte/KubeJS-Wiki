---
title: "Reduce repeated crystal costs by one"
topic_id: addon.kubethaum.bench-discount
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-discount.example1
---

Install the [two-crystal recipe](bench-crystals.md). Provide two Aer and one Ignis, then take the bricks. This discount applies to all crystal costs of two or more per aspect.

Save this in `kubejs/server_scripts/bench-discount.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`cost.reduce(crystalAspect, unitsRemoved)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `crystalAspect` | `entry.aspect()` | Aspect of the crystal being discounted. |
| `unitsRemoved` | `1` | Number of crystals to subtract from this aspect. |

`cost.entries().forEach(visitEntry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `visitEntry` | `entry => { ... }` | Inspect each aspect and its required count. |

`event.setCrystals(crystals)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `crystals` | `cost` | Aspect list used as the crystal requirement. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  let cost = event.getCrystals()
  cost.entries().forEach(entry => {
    if (entry.amount() < 2) return
    // Remove one unit of this aspect from the payment.
    cost = cost.reduce(entry.aspect(), 1)
  })
  event.setCrystals(cost)
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. With the discount installed, one Aer and one Ignis still left the output empty. Supplying the original two Aer and one Ignis enabled the recipe. The craft consumed one Aer and one Ignis, leaving one Aer.
