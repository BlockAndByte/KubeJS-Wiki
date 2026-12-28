---
title: "Inspect a location for taint"
topic_id: addon.kubethaum.taint-check
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.taint-check.example1
---

Check for taint, an active source and nearby seeds without changing any blocks.

Save this in `kubejs/server_scripts/taint-check.js`. Join a test world to run it. The callback runs on each login.

Stay in the same chunk and dimension for 40 ticks after joining. The callback checks for taint at the player’s position when it runs. In a modpack, look up the player by UUID when the delay ends and skip the action if they disconnected or changed dimensions.

## Syntax

`Taint.isTainted(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.hasActiveSource(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.isSustained(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.isNearTaintSeed(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.isAtTaintSeedEdge(level, pos)`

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
    // Test the player position.
    let tainted = Taint.isTainted(level, pos)
    // Look for an active source.
    let source = Taint.hasActiveSource(level, pos)
    // Check whether taint is sustained here.
    let sustained = Taint.isSustained(level, pos)
    // Check the surrounding area for a seed.
    let near = Taint.isNearTaintSeed(level, pos)
    // Test the edge separately.
    let edge = Taint.isAtTaintSeedEdge(level, pos)
    console.info('Taint ' + tainted + ' ' + source + ' ' + sustained + ' ' + near + ' ' + edge)
  })
})
```

## What it does

All five checks returned `false` in a clean area. This test covers the clean case only.
