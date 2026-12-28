---
title: "Change the crystals required for arcane crafting"
topic_id: addon.kubethaum.arcane-crystals
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.arcane-crystals.example1
---

Use an item’s scanned aspects to replace the crystal list on a craft paid without a wand.

Save this in `kubejs/server_scripts/arcane-crystals.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Scanning.itemAspects(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond')` | Item stack to inspect or change. |

`event.setCrystals(crystals)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `crystals` | `aspects` | Aspect list used as the crystal requirement. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (event.isPaidFromWand()) return
  let aspects = Scanning.itemAspects(Item.of('minecraft:diamond'))
  event.setCrystals(aspects)
  console.info('Crystals required ' + event.getCrystals().totalAmount())
})
```

## What it does

The crystal list changed from empty to 30 total units.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
