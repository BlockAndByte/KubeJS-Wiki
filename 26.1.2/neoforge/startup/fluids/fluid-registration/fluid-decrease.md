---
title: Set the level decrease
topic_id: core.startup.fluid-decrease
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-decrease.example
section: Startup scripts
related:
  - core.startup.fluid-slope
  - core.startup.fluid-type-textures
  - core.startup.fluid-bucket
  - core.startup.fluid-block
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).levelDecreasePerBlock(levelDecreasePerBlock)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_decrease'` | Registry name for the new entry. |
| `levelDecreasePerBlock` | `2` | Amount the fluid level decreases as it spreads to another block. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_decrease with the settings below.
	event.create('kubejs:fluid_decrease').levelDecreasePerBlock(2)
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_decrease')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_decrease').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The registered fluid reports a level decrease of two per block.
