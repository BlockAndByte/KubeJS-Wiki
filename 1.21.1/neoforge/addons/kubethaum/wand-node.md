---
title: "Measure Ignis gained from an aura node"
topic_id: addon.kubethaum.wand-node
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-node.example1
---

Aim a wand with room for Ignis at a node containing Ignis. Hold Use for at least a second without switching items. Compare the server log with a use in open air.

Save this in `kubejs/server_scripts/wand-node.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'thaumaturge:wand'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`WandVis.getVis(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `wand` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:ignis'` | Aspect ID to use. |

`event.server.scheduleInTicks(waitTicks, delayedCheck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `waitTicks` | `20` | Delay in server ticks. |
| `delayedCheck` | `() => { ... }` | Read the new value after the delay. |

## Example

```javascript
// Watch uses of the Thaumaturge wand.
ItemEvents.rightClicked('thaumaturge:wand', event => {

  let wand = event.item
  // Read the balance before the first transfer.
  let start = WandVis.getVis(wand, 'thaumaturge:ignis')
  // Sample the same stack one second later.
  event.server.scheduleInTicks(20, () => {
    // Read the current balance in centivis.
    let end = WandVis.getVis(wand, 'thaumaturge:ignis')
    console.info('Ignis gained ' + (end - start))
  })
})
```

## What it does

With an empty wand and no research granted, the first 20 ticks yielded 10 centivis in open air and 400 at a prepared node. Over the longer 35-tick hold the node lost eight units and the wand gained 800 centivis. The wand gained Ignis when held on the node and gained less when aimed into open air. This measures the net change during the sample period. Other uses during that second can change the result.
