---
title: Set fluid density
topic_id: core.startup.fluid-density
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-density.example
section: Startup scripts
related:
  - core.startup.fluid-adjacent
  - core.startup.fluid-resistance
  - core.startup.fluid-rarity
  - core.startup.fluid-temperature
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
| `id` | `'kubejs:fluid_density'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.density(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `1400` | Sets the fluid density. |

`type.density(1400)` Register kubejs:fluid_density with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_density with the settings below.
	event.create('kubejs:fluid_density').type(type => type.density(1400))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_density')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_density').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

Sets the registered fluid type’s density to 1400.
