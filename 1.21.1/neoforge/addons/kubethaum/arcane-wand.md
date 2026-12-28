---
title: "Change a wand payment for arcane crafting"
topic_id: addon.kubethaum.arcane-wand
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.arcane-wand.example1
---

Replace the wand balance required by a wand-paid craft.

Save this in `kubejs/server_scripts/arcane-wand.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setWandCentivis(costs)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `costs` | `{ 'thaumaturge:aer': 25 }` | Centivis required per aspect. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  if (!event.isPaidFromWand()) return
  event.setWandCentivis({ 'thaumaturge:aer': 25 })
  console.info('Wand costs ' + event.getWandCentivis().size())
})
```

## What it does

The cost contained one entry for 25 centivis of Aer.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
