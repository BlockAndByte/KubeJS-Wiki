---
title: "Discount wand casts using alchemy theory points"
topic_id: addon.kubethaum.wand-theory
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-theory.example1
---

Cast Instant Self → Heal below full health. Compare balances of four and five raw alchemy theory points. The discount applies to every spell that reaches this callback. It leaves the points available for later casts.

Save this in `kubejs/server_scripts/wand-theory.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.knowledgePoints(player, type, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`event.setVisCost(cost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `event.getVisCost() / 2` | New vis cost. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  let player = event.getEntity()
  // Read the raw balance rather than whole theory units.
  let points = ThaumProgress.knowledgePoints(player, 'theory', 'thaumaturge:alchemy')
  if (points < 5) return
  event.setVisCost(event.getVisCost() / 2)
  console.info('Theory discount applied')
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The total vis removed across all six aspects was 86, 42 and 86 in order. Halving the requested cost did not produce exactly half the measured drain. At five points the wand spent less vis while restoring the same 2.5 health. Reducing the balance to four restored the original cost.
