---
title: "Check for a taint origin before casting"
topic_id: addon.kubethaum.taint-origin
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.taint-origin.example1
---

Use a disposable test world. Cast Instant Self → Heal first in a clean area and then within a few blocks of a taint seed. Compare seed proximity with the presence of a claiming origin.

Save this in `kubejs/server_scripts/taint-origin.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Taint.isNearTaintSeed(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.getClaimingOrigin(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  let player = event.getEntity()
  let pos = player.blockPosition()
  // Check whether a seed is nearby.
  let near = Taint.isNearTaintSeed(player.level, pos)
  // Look for an origin claiming this position.
  let origin = Taint.getClaimingOrigin(player.level, pos)
  console.info('Seed and origin ' + near + ' ' + (origin != null))
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. Both checks were false in a clean area. With a live taint seed three blocks away on Normal difficulty, both were true. Each cast spent vis and restored 2.5 health. The test checked both values before casting, then measured health and wand vis after each attempt.
