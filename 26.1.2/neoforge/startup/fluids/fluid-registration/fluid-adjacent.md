---
title: Set an adjacent path type
topic_id: core.startup.fluid-adjacent
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-adjacent.example
section: Startup scripts
related:
  - core.startup.fluid-path
  - core.startup.fluid-overlays
  - core.startup.fluid-resistance
  - core.startup.fluid-density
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
| `id` | `'kubejs:fluid_adjacent'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.adjacentPathType(adjacentPathType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `adjacentPathType` | `'water'` | Pathfinding classification of positions next to the fluid. |

`type.adjacentPathType('water')` Register kubejs:fluid_adjacent with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_adjacent with the settings below.
	event.create('kubejs:fluid_adjacent').type(type => type.adjacentPathType('water'))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_adjacent')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_adjacent').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The adjacent path type check returns `WATER`.
