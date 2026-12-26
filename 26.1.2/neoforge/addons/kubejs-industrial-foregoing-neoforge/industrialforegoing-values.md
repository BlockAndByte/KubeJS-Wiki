---
title: Set explicit machine addon values
topic_id: addon.kubejs-industrial-foregoing-neoforge.industrialforegoing-values
kind: guide
addon_id: kubejs-industrial-foregoing-neoforge
folders:
  - startup_scripts
examples:
  - addon.kubejs-industrial-foregoing-neoforge.industrialforegoing-values.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use the value setters when you already know the required multipliers.

## Syntax

`event.create(id, type).speed(value).efficiency(efficiency).processing(processing).range(range)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:direct_addon'` | The registry name for the new entry. |
| `type` | `'industrialforegoing:addon'` | Selects the builder type. |
| `value` | `3` | Rate at which the operation runs. |
| `efficiency` | `0.8` | Efficiency setting for the machine. |
| `processing` | `4` | Processing capacity assigned to the machine. |
| `range` | `5` | Distance over which the machine operates. |

## Example

```javascript
// Register a second addon with explicit values.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Assign the speed, efficiency, processing and range values.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:direct_addon', 'industrialforegoing:addon')
		.speed(3)
		.efficiency(0.8)
		.processing(4)
		.range(5)
})
```

## What it does

The stored values matched speed tier 2, efficiency tier 2, processing tier 3 and range tier 5.

## Augment values

The tier-based and direct examples each produced four settings. Their speed, efficiency, processing and range values matched at 3, 0.8, 4 and 5 respectively.
