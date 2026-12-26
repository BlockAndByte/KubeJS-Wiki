---
title: Set item and particle consumption with handle()
impact_setup: true
check_scope: Accelerator impact
topic_id: addon.kubejs-oritech.oritech-impact-obsidian
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-obsidian.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use one momentum and consume only the item at obsidian.

## Syntax

`OritechEvents.particleImpact(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:obsidian'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `OritechEvents.particleImpact` fires. |

`event.handle(cost, consumeItem, consumeParticle)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `1` | Cost charged for handling the action. |
| `consumeItem` | `true` | Controls whether the item is consumed on impact. |
| `consumeParticle` | `false` | Controls whether the particle is consumed on impact. |

`OritechEvents.particleImpact(target, callback)` selects the block that triggers the handler. `event.handle(cost, consumeItem, consumeParticle)` sets the momentum cost and two independent consumption flags.

## Example

```javascript
// Use one momentum and consume only the item at obsidian.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:obsidian', event => {
	console.info('Impact on obsidian')
	// Return this impact result to the accelerator.
	// Used, consume item, consume particle.
	event.handle(1, true, false)
})
```

## What it does

The impact costs one momentum. The second argument consumes the apple and the third leaves the particle intact. The active item slot ends up empty.
