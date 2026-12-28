---
title: "Compare equipped warp with the boots in hand"
topic_id: addon.kubethaum.boots-warp
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.boots-warp.example1
---

Start with empty feet and no warp. Right-click the air with void boots, then use iron boots to swap them out. Watch the server log after each action.

Save this in `kubejs/server_scripts/boots-warp.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`Warp.getFinalWarp(stack, player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `stack` | Item stack to inspect or change. |
| `player` | `player` | Player whose state is read or changed. |

`event.server.scheduleInTicks(waitTicks, delayedCheck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `waitTicks` | `10` | Delay in server ticks. |
| `delayedCheck` | `() => { ... }` | Read the new value after the delay. |

`Warp.getActualWarp(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

## Example

```javascript
// Watch both pairs of boots.
ItemEvents.rightClicked(event => {
  let stack = event.item
  if (stack.id !== 'thaumaturge:void_boots' && stack.id !== 'minecraft:iron_boots') return
  let player = event.player
  // Inspect the stack before the equipment swap.
  let amount = Warp.getFinalWarp(stack, player)
  // Allow time for the new boots to equip.
  event.server.scheduleInTicks(10, () => {
    console.info('Boot warp ' + amount + ' actual ' + Warp.getActualWarp(player))
  })
})
```

## What it does

The Survival player equipped void boots, then equipped iron boots and got the void boots back in hand. `Warp.getActualWarp` returned zero after each swap. Void boots contributed one point on the stack and iron boots contributed zero.
