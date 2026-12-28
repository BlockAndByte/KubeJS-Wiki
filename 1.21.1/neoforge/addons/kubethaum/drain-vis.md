---
title: "Preview a vis drain and restore it"
topic_id: addon.kubethaum.drain-vis
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.drain-vis.example1
---

Simulate a three-unit drain, then return the amount actually taken. Test this in a disposable world.

Save this in `kubejs/server_scripts/drain-vis.js`. Join a test world to run it. The callback runs on each login.

Stay in the same chunk and dimension for 40 ticks after joining. The callback drains and restores vis at the player’s position when it runs. In a modpack, look up the player by UUID when the delay ends and skip the action if they disconnected or changed dimensions.

## Syntax

`Aura.getVis(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.drainVis(level, pos, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `3` | Vis to request. |
| `simulate` | `true`, `false` | Use true to preview or false to apply the drain. |

`Aura.addVis(level, pos, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `taken` | Vis to add back. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  // Wait two seconds for the chunk aura to initialize.
  event.server.scheduleInTicks(40, () => {
    let level = event.player.level
    let pos = event.player.blockPosition()
    // Save the starting balance.
    let start = Aura.getVis(level, pos)
    // Preview the drain without changing the balance.
    let preview = Aura.drainVis(level, pos, 3, true)
    // Compare the balance after the preview.
    let same = Aura.getVis(level, pos) === start
    // Commit the drain.
    let taken = Aura.drainVis(level, pos, 3, false)
    // Measure the change before restoring the vis.
    let difference = start - Aura.getVis(level, pos)
    // Restore only what was taken.
    Aura.addVis(level, pos, taken)
    // Confirm that the starting balance was restored.
    let restored = Aura.getVis(level, pos) === start
    console.info('Vis ' + preview + ' ' + same + ' ' + difference + ' ' + restored)
  })
})
```

## What it does

The preview returned 3 without changing vis. The committed drain reduced vis by 3 and adding the amount back restored the initial balance.
