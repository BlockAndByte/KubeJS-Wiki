---
title: Set a fluid path type
topic_id: core.startup.fluid-path
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-path.example
section: Startup scripts
related:
  - core.startup.fluid-motion
  - core.startup.fluid-fall
  - core.startup.fluid-overlays
  - core.startup.fluid-adjacent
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
| `id` | `'kubejs:fluid_path'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.pathType(pathType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `pathType` | `'water'` | Pathfinding classification of the fluid itself. |

`type.pathType('water')` Register kubejs:fluid_path with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_path with the settings below.
	event.create('kubejs:fluid_path').type(type => type.pathType('water'))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_path')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_path').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid state reports `WATER` for the path type.
