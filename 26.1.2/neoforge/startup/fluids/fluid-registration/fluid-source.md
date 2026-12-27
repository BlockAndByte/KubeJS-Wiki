---
title: Allow source conversion
topic_id: core.startup.fluid-source
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-source.example
section: Startup scripts
related:
  - core.startup.fluid-tag
  - core.startup.fluid-description
  - core.startup.fluid-drown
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
| `id` | `'kubejs:fluid_source'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.canConvertToSource(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether flowing fluid can form a source block. |

`type.canConvertToSource(true)` Register kubejs:fluid_source with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_source with the settings below.
	event.create('kubejs:fluid_source').type(type => type.canConvertToSource(true))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_source')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_source').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid stack reports that conversion to a source is allowed.
