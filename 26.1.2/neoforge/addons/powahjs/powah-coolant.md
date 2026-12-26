---
title: Set a fluid coolant temperature
topic_id: addon.powahjs.powah-coolant
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-coolant.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Register a fluid as a coolant and set its temperature.

## Syntax

`PowahEvents.registerCoolants(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PowahEvents.registerCoolants` fires. |

`event.addFluid(fluid, temperature)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluid` | `'minecraft:water'` | Fluid to use. |
| `temperature` | `-20` | Temperature assigned to the coolant. |

`event.addFluid('minecraft:water', -20)` Fluid, temperature.

## Example

```javascript
// Add a coolant when Powah builds its data maps.
PowahEvents.registerCoolants(event => {
	// Set the water coolant temperature to minus 20.
	// Fluid, temperature.
	event.addFluid('minecraft:water', -20)
})
```

## What it does

Still water reports a coolant temperature of -20. Powah limits coolant temperatures to the range from -273 to 0.
