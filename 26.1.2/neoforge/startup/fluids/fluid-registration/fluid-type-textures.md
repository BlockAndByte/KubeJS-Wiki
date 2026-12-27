---
title: Set textures and tint on a fluid type
topic_id: core.startup.fluid-type-textures
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-type-textures.example
section: Startup scripts
related:
  - core.startup.fluid-viscosity
  - core.startup.fluid-slope
  - core.startup.fluid-decrease
  - core.startup.fluid-bucket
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
| `id` | `'kubejs:probe_stream'` | Registry name for the new entry. |
| `callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.stillTexture(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:block/lava_still'` | Resource identifier of the texture to use. |

`type.flowingTexture(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:block/lava_flow'` | Resource identifier of the texture to use. |

Inside `.type(callback)`, set `stillTexture(id)` and `flowingTexture(id)` separately. The tint callback supplies the color.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:probe_stream with the settings below.
	event.create('kubejs:probe_stream').type(type => {
		type.stillTexture('minecraft:block/lava_still')
		type.flowingTexture('minecraft:block/lava_flow')
		// Red, green, blue, alpha.
		type.tintFunction((state, level, pos, index) => Color.rgba(192, 96, 48, 255))
	})
})
```

### Example with optional settings

Replace `event.create('kubejs:probe_stream')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:probe_stream').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The `type` callback sets separate texture IDs for still and flowing fluid. The registered type stores `minecraft:block/lava_still` and `minecraft:block/lava_flow`. Its tint callback returns RGB (192, 96, 48).

The registration creates `kubejs:probe_stream_bucket`. The texture IDs and tint were checked on the server. How they appear in the client remains unverified.

[Set screen and block overlays](fluid-overlays.md)
