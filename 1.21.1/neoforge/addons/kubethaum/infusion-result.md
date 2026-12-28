---
title: "Change an infusion result"
topic_id: addon.kubethaum.infusion-result
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.infusion-result.example1
---

Replace the output only when the catalyst is a diamond.

Save this in `kubejs/server_scripts/infusion-result.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.infusionCrafted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setResult(output)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `Item.of('minecraft:emerald')` | Replacement output stack. |

## Example

```javascript
ThaumaturgeEvents.infusionCrafted(event => {
  if (event.getCatalyst().id === 'minecraft:diamond') {
    event.setResult(Item.of('minecraft:emerald'))
  }
})
```

## What it does

The result changed from stone to emerald for a diamond catalyst. An iron ingot left the stone result intact.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
