---
title: "Waive an arcane crafting cost"
topic_id: addon.kubethaum.arcane-cost
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.arcane-cost.example1
---

Make an arcane craft free when the aura cost is exactly 5.

Save this in `kubejs/server_scripts/arcane-cost.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (event.getAuraVis() === 5) event.free()
})
```

## What it does

The unaffordable cost of 5 became affordable at zero cost. A cost of 6 remained unchanged.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
