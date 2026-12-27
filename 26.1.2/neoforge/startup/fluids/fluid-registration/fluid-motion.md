---
title: Scale fluid motion
topic_id: core.startup.fluid-motion
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-motion.example
section: Startup scripts
related:
  - core.startup.fluid-hydrate
  - core.startup.fluid-light
  - core.startup.fluid-fall
  - core.startup.fluid-path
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
| `id` | `'kubejs:fluid_motion'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.motionScale(motionScale)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `motionScale` | `0.03` | Scales entity motion in the fluid. |

`type.motionScale(0.03)` Register kubejs:fluid_motion with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_motion with the settings below.
	event.create('kubejs:fluid_motion').type(type => type.motionScale(0.03))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_motion')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_motion').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The motion scale query returns `0.03`.
