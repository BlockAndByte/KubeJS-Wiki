---
title: Change incoming entity damage
topic_id: core.server.change-incoming-entity-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.change-incoming-entity-damage.example
section: Server scripts
related:
  - core.server.guide-mobevents-afterhurt-attacker
  - core.server.guide-mobevents-beforehurt-attacker
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`EntityEvents.beforeHurt(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.beforeHurt` fires. |

The example reads `event.damage` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
// Filter, event handler.
EntityEvents.beforeHurt('minecraft:pig', event => {
	// Damage using the values below.
	event.damage = 1
})
```

## What it does

Sets incoming pig damage to one point. The test applies a three-point hit and checks that the pig loses one point of health.
