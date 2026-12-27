---
title: Set a fall distance modifier
topic_id: core.startup.fluid-fall
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-fall.example
section: Startup scripts
related:
  - core.startup.fluid-light
  - core.startup.fluid-motion
  - core.startup.fluid-path
  - core.startup.fluid-overlays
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
| `id` | `'kubejs:fluid_fall'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.fallDistanceModifier(fallDistanceModifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fallDistanceModifier` | `0.25` | Factor applied to an entity’s fall distance in this fluid. |

`type.fallDistanceModifier(0.25)` Register kubejs:fluid_fall with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_fall with the settings below.
	event.create('kubejs:fluid_fall').type(type => type.fallDistanceModifier(0.25))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_fall')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_fall').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid type reports a fall distance modifier of `0.25`.
