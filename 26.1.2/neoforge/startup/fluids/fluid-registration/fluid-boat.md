---
title: Enable boat support
topic_id: core.startup.fluid-boat
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-boat.example
section: Startup scripts
related:
  - core.startup.fluid-push
  - core.startup.fluid-swim
  - core.startup.fluid-extinguish
  - core.startup.fluid-hydrate
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).type(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_boat'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.supportsBoating(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether a boat can travel on the fluid. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_boat with the settings below.
	event.create('kubejs:fluid_boat').type(type => type.supportsBoating(true))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_boat')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_boat').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The boat support check returns `true`.
