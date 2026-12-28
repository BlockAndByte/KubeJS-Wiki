---
title: "Halve the base vis cost with an off-hand diamond"
topic_id: addon.kubethaum.wand-discount
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-discount.example1
---

Equip a diamond in your off hand and cast with a wand that can already afford the spell. The initial affordability check happens before this callback.

Save this in `kubejs/server_scripts/wand-discount.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Instant). Start below full health and use the wand in Survival. Compare with an empty off hand. This rule applies to all matching casts while the script is installed.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setVisCost(cost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `event.getVisCost() / 2` | New vis cost. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getEntity().getOffhandItem().id !== 'minecraft:diamond') return
  event.setVisCost(event.getVisCost() / 2)
  console.info('Vis discounted')
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. The player gained 2.5 health on both casts. The wand spent 86 centivis with an empty off hand and 42 with a diamond. Halving the base cost did not halve the final payment exactly.

## Issues

In a separate check, calling `event.setVisCost(0)` consumed no vis but also produced no healing. Use a positive cost for this setup.
