---
title: Adjust damage while wearing a ring
topic_id: addon.kubecurios.kubecurios-damage
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-damage.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

## Syntax

`event.create(id, type).slot(slot).outgoingDamagePercent(outgoingDamagePercent).incomingDamagePercent(incomingDamagePercent).incomingDamageTypePercent(type, percent)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:combat_ring'` | Registry name for the new entry. |
| `create.type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `outgoingDamagePercent` | `25` | Percentage adjustment to damage dealt. |
| `incomingDamagePercent` | `-50` | Percentage adjustment to damage received. |
| `incomingDamageTypePercent.type` | `'minecraft:fall'` | Damage type affected by the percentage adjustment. |
| `percent` | `-50` | Percentage adjustment to damage received from the selected type. |

`.incomingDamageTypePercent(type, percent)` applies the extra fall damage reduction after the general reduction.

## Example

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Adjust damage while wearing a ring
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:combat_ring', 'kubecurios:curio')
		.slot('ring')
		.outgoingDamagePercent(25)
		.incomingDamagePercent(-50)
		// Type or tag, percent.
		.incomingDamageTypePercent('minecraft:fall', -50)
})
```

## What it does

A four-point outgoing hit deals five points. A four-point incoming hit deals two. The fall reduction halves the remaining two points again, leaving one point of fall damage.
