---
title: Set fluid blast resistance
topic_id: core.startup.fluid-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-resistance.example
section: Startup scripts
related:
  - core.startup.fluid-overlays
  - core.startup.fluid-adjacent
  - core.startup.fluid-density
  - core.startup.fluid-rarity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).explosionResistance(explosionResistance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_resistance'` | Registry name for the new entry. |
| `explosionResistance` | `8` | Resistance to explosions. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_resistance with the settings below.
	event.create('kubejs:fluid_resistance').explosionResistance(8)
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_resistance')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_resistance').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid state reports a blast resistance of 8.
