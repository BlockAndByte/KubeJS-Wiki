---
title: "Preview and remove flux"
topic_id: addon.kubethaum.flux
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.flux.example1
---

Measure a temporary flux increase in a disposable world. This example runs on each login.

Save this in `kubejs/server_scripts/flux.js`. Join a test world to run it. The callback runs on each login.

Stay in the same chunk and dimension for 40 ticks after joining. The callback adds and drains flux at the player’s position when it runs. In a modpack, look up the player by UUID when the delay ends and skip the action if they disconnected or changed dimensions.

## Syntax

`Aura.addFlux(level, pos, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `8` | Flux to introduce. |

`Aura.drainFlux(level, pos, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `3`, `8` | Flux to request. |
| `simulate` | `true`, `false` | Use true to preview or false to apply the drain. |

`Aura.getFlux(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  // Wait two seconds for the chunk aura to initialize.
  event.server.scheduleInTicks(40, () => {
    let level = event.player.level
    let pos = event.player.blockPosition()
    // Introduce eight units of flux.
    Aura.addFlux(level, pos, 8)
    // Simulate removing three units.
    let preview = Aura.drainFlux(level, pos, 3, true)
    // Check the balance after the preview.
    let balance = Aura.getFlux(level, pos)
    // Remove the eight units again.
    let removed = Aura.drainFlux(level, pos, 8, false)
    // Read the final balance.
    let end = Aura.getFlux(level, pos)
    console.info('Flux ' + preview + ' ' + balance + ' ' + removed + ' ' + end)
  })
})
```

## What it does

In a chunk starting with zero flux the preview returned 3 and left 8 in place. The real drain removed 8 and left zero.
