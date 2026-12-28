---
title: "Stop using a wand above an Ignis limit"
topic_id: addon.kubethaum.wand-guard-charge
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-guard-charge.example1
---

Try a wand without a focus on a node containing Ignis. This rule blocks the item use event at 500 centivis or more. It can also block spells, so test it separately.

Save this in `kubejs/server_scripts/wand-guard-charge.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'thaumaturge:wand'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`WandVis.getVis(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `event.item` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:ignis'` | Aspect ID to use. |

## Example

```javascript
// Check each right click with the wand.
ItemEvents.rightClicked('thaumaturge:wand', event => {
  // Check the current Ignis balance in centivis.
  let stored = WandVis.getVis(event.item, 'thaumaturge:ignis')
  if (stored < 500) return
  console.info('Ignis limit ' + stored)
  event.cancel()
})
```

## What it does

Both tests held Use for 20 client ticks with a prepared Ignis node and no granted research. A wand starting at 500 centivis left the node untouched. After the balance was lowered to 499, a new use drew Ignis. This checks the starting balance only. It does not cap the amount transferred during a hold.
