---
title: Set fluid tick interval
topic_id: core.startup.fluid-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-tick.example
section: Startup scripts
related:
  - core.startup.fluid-rarity
  - core.startup.fluid-temperature
  - core.startup.fluid-viscosity
  - core.startup.fluid-slope
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tickRate(tickRate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_tick'` | Registry name for the new entry. |
| `tickRate` | `11` | Delay in ticks between fluid updates. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_tick with the settings below.
	event.create('kubejs:fluid_tick').tickRate(11)
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_tick')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_tick').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid reports a tick delay of 11 ticks.
