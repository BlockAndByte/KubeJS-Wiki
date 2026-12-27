---
title: Disable entity pushing
topic_id: core.startup.fluid-push
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-push.example
section: Startup scripts
related:
  - core.startup.fluid-description
  - core.startup.fluid-drown
  - core.startup.fluid-swim
  - core.startup.fluid-boat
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
| `id` | `'kubejs:fluid_push'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.canPushEntity(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Controls whether flowing fluid moves entities. |

`type.canPushEntity(false)` Register kubejs:fluid_push with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_push with the settings below.
	event.create('kubejs:fluid_push').type(type => type.canPushEntity(false))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_push')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_push').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The entity push check returns `false`.
