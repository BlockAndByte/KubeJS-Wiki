---
title: "Block instant spells at a warp threshold"
topic_id: addon.kubethaum.warp-limit
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.warp-limit.example1
---

Use a test player below full health with Instant Self → Heal. Compare no warp, two temporary warp, then two and finally three normal warp while the temporary amount stays at two. This rule applies to instant spells.

Save this in `kubejs/server_scripts/warp-limit.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Warp.getActualWarp(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'instant') return
  let player = event.getEntity()
  if (Warp.getActualWarp(player) < 3) return
  console.info('Warp threshold reached')
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The two temporary points did not count toward actual warp. The first three casts healed 2.5 health and spent vis. At three normal warp the cast was blocked with no healing or vis loss.
