---
title: Charge a copy of a wand
topic_id: addon.kubejs-thaumaturge.thaumaturge-wand
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-wand.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Set the air charge on a copy and compare the two stacks.

## Syntax

`WandVis.withVis(wand, aspectId, centivis)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `wand` | Wand whose stored vis should change. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |
| `centivis` | `100` | Vis amount in hundredths of a unit. |

`WandVis.withVis(wand, 'thaumaturge:aer', 100)` Wand, aspect, centivis.

## Example

```javascript
// Start with an uncharged wand.
const wand = Item.of('thaumaturge:wand')

// Put 100 centivis of air on a copy.
// Wand, aspect, centivis.
const charged = WandVis.withVis(wand, 'thaumaturge:aer', 100)
// Wand, aspect.
console.info('Air charge ' + WandVis.getVis(charged, 'thaumaturge:aer'))
```

## What it does

The log shows 100 centivis. The original wand still has zero air charge.
