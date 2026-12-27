---
title: Set fluid temperature
topic_id: core.startup.fluid-temperature
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-temperature.example
section: Startup scripts
related:
  - core.startup.fluid-density
  - core.startup.fluid-rarity
  - core.startup.fluid-tick
  - core.startup.fluid-viscosity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'fluid'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).type(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_temperature'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.temperature(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `330` | Temperature assigned to the entry. |

`type.temperature(330)` Register kubejs:fluid_temperature with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_temperature with the settings below.
	event.create('kubejs:fluid_temperature').type(type => type.temperature(330))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_temperature')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_temperature').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

Sets the registered fluid type’s temperature to 330.
