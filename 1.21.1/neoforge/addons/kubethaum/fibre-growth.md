---
title: "Request taint fibre growth after a cast"
topic_id: addon.kubethaum.fibre-growth
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.fibre-growth.example1
---

Use only in a disposable world. Stand on a flat stone in the Tainted Lands biome. Cast Instant Self → Heal. The script makes repeated growth attempts and can spread taint.

Save this in `kubejs/server_scripts/fibre-growth.js`. Open a test world to load it. Try the same tier 3 focus with an empty wand and a funded wand in Survival.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Taint.spreadFibres(level, pos, force)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `force` | `true` | True bypasses the normal growth chance and origin payment checks. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  let player = event.getEntity()
  let pos = player.blockPosition()
  for (let i = 0; i < 64; i++) {
    // Force an attempt around the player.
    Taint.spreadFibres(player.level, pos, true)
  }
})
```

## What it does

In Survival with all research granted, the empty wand produced no fibres. The funded cast produced six fibre blocks in the checked area after 64 attempts. The test used a stone floor in Tainted Lands with random ticks disabled. Growth is random.
