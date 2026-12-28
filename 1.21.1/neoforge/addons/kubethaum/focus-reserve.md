---
title: "Keep one XP level after inscribing a focus"
topic_id: addon.kubethaum.focus-reserve
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.focus-reserve.example1
---

Use a Self → Heal draft costing two levels and supply both required crystals. Try pressing Inscribe with one, two and three levels. This rule checks every inscription.

Save this in `kubejs/server_scripts/focus-reserve.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  let remaining = event.getEntity().experienceLevel - event.getXp()
  console.info('Projected levels ' + remaining)
  if (remaining < 1) event.cancel()
})
```

## What it does

The test prepared the focus and spell draft in a focal manipulator for a Survival player with all research granted. The client pressed Inscribe. At one level, the attempt did not reach the callback. At two, the script logged zero and canceled before payment. At three, the spell finished with one level left.
