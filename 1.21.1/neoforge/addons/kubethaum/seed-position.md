---
title: "Register and remove a taint seed position"
topic_id: addon.kubethaum.seed-position
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.seed-position.example1
---

Use only in a disposable world. Stand on an unclaimed block and use a stick. Stay on that block and use a feather to remove the registration. This changes the registry of seed positions.

Save this in `kubejs/server_scripts/seed-position.js`. Open a test world to load it. The example runs silently.

## Syntax

`ItemEvents.rightClicked(onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`Taint.addTaintSeed(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.removeTaintSeed(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

## Example

```javascript
// Use these two items only for this test.
ItemEvents.rightClicked(event => {
  let player = event.player
  let pos = player.blockPosition()
  if (event.item.id === 'minecraft:stick') {
    // Add this position to the seed registry.
    Taint.addTaintSeed(player.level, pos)
  } else if (event.item.id === 'minecraft:feather') {
    // Remove the same position from the registry.
    Taint.removeTaintSeed(player.level, pos)
  }
})
```

## What it does

The registry gained the position after the stick and lost it after the feather. Registering a position alone did not spawn a seed entity. The test checked the in-memory registry before and after each use. Persistence across world reloads was not tested.
