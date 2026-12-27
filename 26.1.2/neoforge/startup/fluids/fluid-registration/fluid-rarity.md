---
title: Set fluid rarity
topic_id: core.startup.fluid-rarity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-rarity.example
section: Startup scripts
related:
  - core.startup.fluid-resistance
  - core.startup.fluid-density
  - core.startup.fluid-temperature
  - core.startup.fluid-tick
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
| `id` | `'kubejs:fluid_rarity'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.rarity(rarity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rarity` | `'rare'` | Rarity assigned to the entry. |

`type.rarity('rare')` Register kubejs:fluid_rarity with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_rarity with the settings below.
	event.create('kubejs:fluid_rarity').type(type => type.rarity('rare'))
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_rarity')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_rarity').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The fluid type reports `RARE` rarity.
