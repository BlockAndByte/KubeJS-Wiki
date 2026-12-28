---
title: "Change ecological pressure"
topic_id: addon.kubethaum.pressure
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.pressure.example1
---

In a disposable world, measure how a small pressure change affects a clean location.

Save this in `kubejs/server_scripts/pressure.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Taint.getEcologicalPressure(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Taint.addEcologicalPressure(level, pos, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `0.25` | Pressure increase. |

`Taint.cleanEcologicalPressure(level, pos, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `0.25` | Pressure to remove. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let level = event.player.level
  let pos = event.player.blockPosition()
  // Skip locations with existing pressure.
  if (Taint.getEcologicalPressure(level, pos) !== 0) return
  // Apply a quarter unit of pressure.
  Taint.addEcologicalPressure(level, pos, 0.25)
  // Measure before cleaning.
  let raised = Taint.getEcologicalPressure(level, pos)
  // Remove the same amount.
  Taint.cleanEcologicalPressure(level, pos, 0.25)
  // Verify the final value.
  let cleaned = Taint.getEcologicalPressure(level, pos)
  console.info('Pressure ' + raised + ' ' + cleaned)
})
```

## What it does

The reading rose from 0 to 0.25 and returned to 0. This tests the pressure value only.
