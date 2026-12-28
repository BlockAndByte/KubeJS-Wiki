---
title: "Change the vis in a wand"
topic_id: addon.kubethaum.wand-vis
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-vis.example1
---

Set a starting balance, spend some Aer and read the remaining amount. All three calls use the same wand stack.

Save this in `kubejs/server_scripts/wand-vis.js` and open a world.

## Syntax

`WandVis.setVis(wand, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `wand` | Wand stack to change or inspect. |
| `aspect` | `aspect` | Aer, identified by `thaumaturge:aer`. |
| `amount` | `50` | Starting balance in centivis. |

`WandVis.addVis(wand, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `wand` | Wand stack to change or inspect. |
| `aspect` | `aspect` | Aer, identified by `thaumaturge:aer`. |
| `amount` | `-15` | Subtracts 15 centivis. |

`WandVis.getVis(wand, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `wand` | Wand stack to change or inspect. |
| `aspect` | `aspect` | Aer, identified by `thaumaturge:aer`. |

## Example

```javascript
ServerEvents.loaded(event => {
  let wand = Item.of('thaumaturge:wand')
  let aspect = 'thaumaturge:aer'
  // Start with 50 centivis of Aer.
  WandVis.setVis(wand, aspect, 50)
  // Spend 15 centivis.
  WandVis.addVis(wand, aspect, -15)
  // Read the balance for the same aspect.
  console.info('Remaining centivis ' + WandVis.getVis(wand, aspect))
})
```

## What it does

The server logged `Remaining centivis 35`. A fresh wand returned 0. This example changes a temporary stack and leaves equipped wands alone.
