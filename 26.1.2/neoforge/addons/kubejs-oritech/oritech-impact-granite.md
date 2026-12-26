---
title: Consume the item and particle with absorb(true)
impact_setup: true
check_scope: Accelerator impact
topic_id: addon.kubejs-oritech.oritech-impact-granite
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-granite.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Absorb both the particle and its item at granite.

## Syntax

`OritechEvents.particleImpact(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:granite'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `OritechEvents.particleImpact` fires. |

`event.absorb(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether the impact absorbs the incoming particle. |

`OritechEvents.particleImpact(target, callback)` selects the block that triggers the handler. `event.absorb(true)` absorbs the particle and consumes the active item.

## Example

```javascript
// Absorb both the particle and its item at granite.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:granite', event => {
	console.info('Impact on granite')
	// Return this impact result to the accelerator.
	event.absorb(true)
})
```

## What it does

The granite impact consumes both the particle and the apple. The accelerator has no active item afterward.
