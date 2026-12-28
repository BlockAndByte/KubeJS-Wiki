---
title: "Require nearby aura without spending it"
topic_id: addon.kubethaum.wand-aura-check
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-aura-check.example1
---

Cast Instant Self → Heal in a chunk with plenty of vis. Try again below 20 local vis and after replenishment. The rule checks local availability for instant spells. The wand still pays its usual cost.

Save this in `kubejs/server_scripts/wand-aura-check.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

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
| `amount` | `20` | Vis to request. |
| `simulate` | `true` | Use true to preview or false to apply the drain. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'instant') return
  let player = event.getEntity()
  let level = player.level
  let pos = player.blockPosition()
  // Read vis immediately before the preview.
  let before = Aura.getVis(level, pos)
  // Simulate a drain of twenty vis without applying it.
  let available = Aura.drainVis(level, pos, 20, true)
  // Check the balance again in the same callback.
  let after = Aura.getVis(level, pos)
  console.info('Aura check ' + (available >= 20) + ' ' + (before === after))
  if (available < 20) event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The simulated drain left the local balance unchanged in all three callbacks. Only the low-aura cast was blocked. Each allowed cast restored 2.5 health and spent wand vis.
