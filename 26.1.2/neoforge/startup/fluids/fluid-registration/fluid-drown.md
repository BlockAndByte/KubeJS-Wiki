---
title: Disable drowning
topic_id: core.startup.fluid-drown
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-drown.example
section: Startup scripts
related:
  - core.startup.fluid-source
  - core.startup.fluid-description
  - core.startup.fluid-push
  - core.startup.fluid-swim
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).type(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_drown'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.canDrown(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Controls whether entities can drown in this fluid. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_drown with the settings below.
	event.create('kubejs:fluid_drown').type(type => type.canDrown(false))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_drown')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_drown').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The drowning check returns `false`.
