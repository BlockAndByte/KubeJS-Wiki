---
title: Set fluid viscosity
topic_id: core.startup.fluid-viscosity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-viscosity.example
section: Startup scripts
related:
  - core.startup.fluid-temperature
  - core.startup.fluid-tick
  - core.startup.fluid-slope
  - core.startup.fluid-type-textures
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
| `id` | `'kubejs:fluid_viscosity'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.viscosity(viscosity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `viscosity` | `2000` | Resistance of the fluid to flow. |

`type.viscosity(2000)` Register kubejs:fluid_viscosity with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_viscosity with the settings below.
	event.create('kubejs:fluid_viscosity').type(type => type.viscosity(2000))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_viscosity')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_viscosity').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

Sets the registered fluid type’s viscosity to 2000.
