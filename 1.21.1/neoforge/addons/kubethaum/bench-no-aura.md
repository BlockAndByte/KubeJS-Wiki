---
title: "Set a wand payment and clear the aura cost"
topic_id: addon.kubethaum.bench-no-aura
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-no-aura.example1
---

Install the [clay brick recipe](bench-brick.md). Place a wand with Ignis in the workbench and craft the bricks. This example changes all wand-paid crafts. Compare local aura with the [Ignis payment](bench-ignis.md) example installed separately.

Save this in `kubejs/server_scripts/bench-no-aura.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setAuraVis(cost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `0` | New vis cost. |

`event.setWandCentivis(costs)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `costs` | `{ 'thaumaturge:ignis': 100 }` | Centivis required per aspect. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (!event.isPaidFromWand()) return
  event.setAuraVis(0)
  event.setWandCentivis({ 'thaumaturge:ignis': 100 })
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. The aura cost read zero and local aura went from 152.5 to 152.75. The player took two bricks and spent 100 centivis of Ignis. Local aura did not decrease between preview and pickup.
