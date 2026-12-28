---
title: "Check the inscription location and spell summary"
topic_id: addon.kubethaum.focus-summary
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.focus-summary.example1
---

Prepare Instant Self → Heal in a focal manipulator. Use a blank tier 3 focus, supply the crystals and press Inscribe. Look for the block ID, validity, complexity and level cost in the log.

Save this in `kubejs/server_scripts/focus-summary.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.getEntity().level.getBlock(hitPos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hitPos` | `event.getPos()` | Position of the focal manipulator. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  let table = event.getEntity().level.getBlock(event.getPos())
  let summary = event.getSummary()
  console.info('Draft ' + table.id + ' ' + summary.valid() + ' ' + summary.complexity() + ' ' + summary.xp())
})
```

## What it does

The test prepared the focus and spell draft in a focal manipulator for a Survival player with all research granted. The client pressed Inscribe. The summary identified a valid spell with complexity four and a two-level cost. The player lost two levels and the finished focus stored the draft.
