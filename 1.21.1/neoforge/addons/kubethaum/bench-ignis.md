---
title: "Charge Ignis for a wand-paid arcane craft"
topic_id: addon.kubethaum.bench-ignis
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-ignis.example1
---

Install the [clay brick recipe](bench-brick.md). Place a wand with Ignis in the workbench and craft the bricks. This example replaces the payment for all wand-paid crafts.

Save this in `kubejs/server_scripts/bench-ignis.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setWandCentivis(costs)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `costs` | `{ 'thaumaturge:ignis': 100 }` | Centivis required per aspect. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (!event.isPaidFromWand()) return
  event.setWandCentivis({ 'thaumaturge:ignis': 100 })
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. Ignis fell from 2,000 to 1,900 centivis. Local aura also fell from 152.5 to 144.75 over the observation interval. Changing the wand cost alone does not guarantee a free aura payment. The test checked all six primal balances. Only Ignis decreased when the player took the two bricks.
