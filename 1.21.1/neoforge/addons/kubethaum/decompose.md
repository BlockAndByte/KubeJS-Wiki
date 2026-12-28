---
title: "Change the aspects of a dissolved item"
topic_id: addon.kubethaum.decompose
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.decompose.example1
---

Give a stick the scanned aspects of a diamond when it dissolves.

Save this in `kubejs/server_scripts/decompose.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.crucibleDecompose(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Scanning.itemAspects(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond')` | Item stack to inspect or change. |

`event.setAspects(aspects)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspects` | `Scanning.itemAspects(Item.of('minecraft:diamond'))` | New aspect list for the dissolved item. |

## Example

```javascript
ThaumaturgeEvents.crucibleDecompose(event => {
  if (event.getItem().id === 'minecraft:stick') {
    event.setAspects(Scanning.itemAspects(Item.of('minecraft:diamond')))
  }
})
```

## What it does

The stick event changed from an empty aspect list to 30 units. The stone control retained its empty list.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
