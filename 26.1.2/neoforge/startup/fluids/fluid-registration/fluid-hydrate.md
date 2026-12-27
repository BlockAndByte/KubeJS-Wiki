---
title: Enable hydration
topic_id: core.startup.fluid-hydrate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-hydrate.example
section: Startup scripts
related:
  - core.startup.fluid-boat
  - core.startup.fluid-extinguish
  - core.startup.fluid-light
  - core.startup.fluid-motion
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).type(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_hydrate'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.canHydrate(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether the fluid can hydrate nearby blocks. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_hydrate with the settings below.
	event.create('kubejs:fluid_hydrate').type(type => type.canHydrate(true))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_hydrate')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_hydrate').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The hydration check accepts the new fluid stack.
