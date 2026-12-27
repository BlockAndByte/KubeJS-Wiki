---
title: Set slope search distance
topic_id: core.startup.fluid-slope
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-slope.example
section: Startup scripts
related:
  - core.startup.fluid-tick
  - core.startup.fluid-viscosity
  - core.startup.fluid-type-textures
  - core.startup.fluid-decrease
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).slopeFindDistance(slopeFindDistance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_slope'` | Registry name for the new entry. |
| `slopeFindDistance` | `6` | Distance searched for a downward path as the fluid spreads. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_slope with the settings below.
	event.create('kubejs:fluid_slope').slopeFindDistance(6)
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_slope')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_slope').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The registered fluid reports a slope search distance of six blocks.
