---
title: Pass through andesite with passThrough()
impact_setup: true
check_scope: Accelerator impact
topic_id: addon.kubejs-oritech.oritech-impact-andesite
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-andesite.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Let a particle cross andesite without using momentum.

## Syntax

`OritechEvents.particleImpact(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:andesite'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `OritechEvents.particleImpact` fires. |

`event.passThrough()`

`OritechEvents.particleImpact(target, callback)` selects the block that triggers the handler. `event.passThrough()` lets the particle continue without a momentum cost.

## Example

```javascript
// Let a particle cross andesite without using momentum.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:andesite', event => {
	console.info('Impact on andesite')
	// Return this impact result to the accelerator.
	event.passThrough()
})
```

## What it does

The particle crosses andesite without spending momentum. Both the particle and the apple remain available.
