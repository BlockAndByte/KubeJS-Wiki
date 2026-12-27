---
title: Choose a fluid translation key
topic_id: core.startup.fluid-description
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-description.example
section: Startup scripts
related:
  - core.startup.fluid-tag
  - core.startup.fluid-source
  - core.startup.fluid-drown
  - core.startup.fluid-push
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
| `id` | `'kubejs:fluid_description'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.descriptionId(descriptionId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `descriptionId` | `'block.minecraft.water'` | Translation key used for the fluid name. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_description with the settings below.
	event
		.create('kubejs:fluid_description')
		.type(type => type.descriptionId('block.minecraft.water'))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_description')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_description').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid type returns `block.minecraft.water` as its translation key.
