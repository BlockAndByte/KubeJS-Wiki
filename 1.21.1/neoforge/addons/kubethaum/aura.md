---
title: "Read the local aura"
topic_id: addon.kubethaum.aura
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.aura.example1
---

Check the balance of vis and flux in the player’s chunk shortly after login.

Save this in `kubejs/server_scripts/aura.js`. Join a test world to run it. The callback runs on each login.

Stay in the same chunk and dimension for 40 ticks after joining. The callback reads the aura at the player’s position when it runs. In a modpack, look up the player by UUID when the delay ends and skip the action if they disconnected or changed dimensions.

## Syntax

`Aura.getAuraBase(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.getVis(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.getFlux(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.getTotalAura(level, pos)`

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
    // Inspect the base aura at the player position.
    let base = Aura.getAuraBase(level, pos)
    // Read the available vis.
    let vis = Aura.getVis(level, pos)
    // Read the current flux.
    let flux = Aura.getFlux(level, pos)
    // Compare the two components with the reported total.
    let total = Aura.getTotalAura(level, pos)
    console.info('Aura ' + (base > 0) + ' ' + (vis > 0) + ' ' + (vis + flux === total))
  })
})
```

## What it does

The log showed `Aura true true true`. The base and vis were positive and vis plus flux matched the reported total. The values vary by chunk.
