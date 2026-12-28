---
title: "Check whether a chunk can accept more vis"
topic_id: addon.kubethaum.aura-room
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.aura-room.example1
---

Check capacity, flux saturation and the preservation decision after the player joins.

Save this in `kubejs/server_scripts/aura-room.js`. Join a test world to run it. The callback runs on each login.

Stay in the same chunk and dimension for 40 ticks after joining. The callback checks capacity at the player’s position when it runs. In a modpack, look up the player by UUID when the delay ends and skip the action if they disconnected or changed dimensions.

## Syntax

`Aura.capacityRemaining(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.canAcceptVis(level, pos, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `1` | Amount of vis to check. |

`Aura.getFluxSaturation(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.shouldPreserveAura(level, player, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `player` | `event.player` | Player whose state is read or changed. |
| `pos` | `pos` | Block position to inspect or change. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  // Wait two seconds for the chunk aura to initialize.
  event.server.scheduleInTicks(40, () => {
    let level = event.player.level
    let pos = event.player.blockPosition()
    // Read available space.
    let room = Aura.capacityRemaining(level, pos)
    // Check whether a single unit would fit.
    let fits = Aura.canAcceptVis(level, pos, 1)
    // Read the fraction occupied by flux.
    let saturation = Aura.getFluxSaturation(level, pos)
    // Check the preservation decision for this player.
    let preserve = Aura.shouldPreserveAura(level, event.player, pos)
    console.info('Room ' + room + ' ' + fits + ' ' + saturation + ' ' + preserve)
  })
})
```

## What it does

The starting chunk had no free capacity, rejected one more unit and reported zero flux saturation. The preservation check returned `false` for the test player.
