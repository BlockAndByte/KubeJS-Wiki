---
title: Make a fluid emit light
topic_id: core.startup.fluid-light
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-light.example
section: Startup scripts
related:
  - core.startup.fluid-extinguish
  - core.startup.fluid-hydrate
  - core.startup.fluid-motion
  - core.startup.fluid-fall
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
| `id` | `'kubejs:fluid_light'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.lightLevel(lightLevel)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `lightLevel` | `9` | Amount of light emitted by the block. |

`type.lightLevel(9)` Register kubejs:fluid_light with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_light with the settings below.
	event.create('kubejs:fluid_light').type(type => type.lightLevel(9))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_light')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_light').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid type reports light level 9.
