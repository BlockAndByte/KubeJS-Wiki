---
title: Skip bucket registration
topic_id: core.startup.fluid-bucket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-bucket.example
section: Startup scripts
related:
  - core.startup.fluid-type-textures
  - core.startup.fluid-decrease
  - core.startup.fluid-block
  - core.startup.tint-a-flowing-fluid
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).noBucket()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_bucket'` | Registry name for the new entry. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_bucket with the settings below.
	event.create('kubejs:fluid_bucket').noBucket()
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_bucket')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_bucket').translucent()`

- `.translucent()` Enables translucent fluid rendering.

## What it does

The registered fluid returns `minecraft:air` as its bucket item.
