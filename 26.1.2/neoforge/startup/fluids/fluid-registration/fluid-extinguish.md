---
title: Enable extinguishing
topic_id: core.startup.fluid-extinguish
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-extinguish.example
section: Startup scripts
related:
  - core.startup.fluid-swim
  - core.startup.fluid-boat
  - core.startup.fluid-hydrate
  - core.startup.fluid-light
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).type(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_extinguish'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.canExtinguish(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether the fluid extinguishes fire. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_extinguish with the settings below.
	event.create('kubejs:fluid_extinguish').type(type => type.canExtinguish(true))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_extinguish')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_extinguish').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The extinguishing check returns `true`.
