---
title: "Request spell effects at a hit position"
topic_id: addon.kubethaum.spell-fx
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-fx.example1
---

Use the caster and target positions to request three visual effects.

Save this in `kubejs/server_scripts/spell-fx.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.impact(point)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `point` | `point` | Position of the effect. |

`event.burst(point, direction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `point` | `point` | Position of the effect. |
| `direction` | `target.getDirection()` | Direction of the burst. |

`event.arc(start, end)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `start` | `caster.position()` | Start of the arc. |
| `end` | `point` | End of the arc. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  let caster = event.getCaster()
  let target = event.getTarget()
  let point = target.getPosition()
  event.impact(point)
  // Point the burst along the hit direction.
  event.burst(point, target.getDirection())
  // Connect the caster to the impact point.
  event.arc(caster.position(), point)
})
```

## What it does

The effect handler received one impact, one burst and one arc request. The test recorded the requests without rendering them on a client.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
