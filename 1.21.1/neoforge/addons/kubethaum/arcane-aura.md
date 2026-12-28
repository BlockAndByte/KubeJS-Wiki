---
title: "Set the aura cost of an arcane craft"
topic_id: addon.kubethaum.arcane-aura
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.arcane-aura.example1
---

Change the aura cost only when the craft does not draw from a wand.

Save this in `kubejs/server_scripts/arcane-aura.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setAuraVis(cost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `3` | New vis cost. |

`event.setAffordable(affordable)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `affordable` | `false` | Whether the craft is affordable. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (event.isPaidFromWand()) return
  event.setAuraVis(3)
  event.setAffordable(false)
})
```

## What it does

The supplied non-wand cost changed from 5 to 3 and was marked unaffordable. The wand-paid control kept its cost and affordability flag.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
