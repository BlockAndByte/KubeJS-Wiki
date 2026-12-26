---
title: Consume only the particle with absorb()
impact_setup: true
check_scope: Accelerator impact
topic_id: addon.kubejs-oritech.oritech-impact-stone
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-stone.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Absorb the particle while keeping its item.

## Syntax

`OritechEvents.particleImpact(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `OritechEvents.particleImpact` fires. |

`event.absorb()`

`OritechEvents.particleImpact(target, callback)` selects the block that triggers the handler. `event.absorb()` absorbs the particle and keeps the active item.

## Example

```javascript
// Absorb the particle while keeping its item.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:stone', event => {
	console.info('Impact on stone')
	// Return this impact result to the accelerator.
	event.absorb()
})
```

## What it does

Stone absorbs the particle. The accelerator keeps the apple as its active item. To consume both, see [absorb(true)](oritech-impact-granite.md).
