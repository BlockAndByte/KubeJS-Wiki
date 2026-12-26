---
title: Set the momentum cost with handle(cost)
impact_setup: true
check_scope: Accelerator impact
topic_id: addon.kubejs-oritech.oritech-impact-diorite
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-diorite.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Set a cost of one momentum at diorite.

## Syntax

`OritechEvents.particleImpact(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diorite'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `OritechEvents.particleImpact` fires. |

`event.handle(cost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `1` | Cost charged for handling the action. |

`OritechEvents.particleImpact(target, callback)` selects the block that triggers the handler. `event.handle(cost)` sets the momentum cost and keeps both the item and the particle.

## Example

```javascript
// Set a cost of one momentum at diorite.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:diorite', event => {
	console.info('Impact on diorite')
	// Return this impact result to the accelerator.
	event.handle(1)
})
```

## What it does

The particle spends one momentum on diorite. The single argument leaves both consumption flags off, so the apple stays active.
