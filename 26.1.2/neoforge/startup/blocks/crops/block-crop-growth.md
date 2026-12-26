---
title: Set crop growth from bone meal and random ticks
topic_id: core.startup.block-crop-growth
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-growth.example
section: Startup scripts
related:
  - core.startup.block-crop-shape
  - core.startup.block-crop-soil
  - core.startup.block-crop-count
  - core.startup.block-crop-item
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).age(maxAge, callback).bonemeal(callback).growTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:probe_growth'` | Registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `maxAge` | `5` | Highest growth stage to register for the crop. |
| `age.callback` | `builder => { … }` | Defines the shape of the crop at each growth stage. |
| `bonemeal.callback` | `ctx => { … }` | Handles the application of bone meal to the crop. |
| `growTick.callback` | `ctx => { … }` | Handles a growth tick for the crop. |

`builder.shape(age, minX, minY, minZ, maxX, maxY, maxZ)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `age` | `0` | Growth stage of the crop. |
| `minX` | `0` | Lower bound on the X axis. |
| `minY` | `0` | Lower bound on the Y axis. |
| `minZ` | `0` | Lower bound on the Z axis. |
| `maxX` | `16` | Upper bound on the X axis. |
| `maxY` | `4` | Upper bound on the Y axis. |
| `maxZ` | `16` | Upper bound on the Z axis. |

`.age(maxAge, callback)` starts counting at zero. `shape(age, minX, minY, minZ, maxX, maxY, maxZ)` assigns an outline to a specific stage. Bone meal and random ticks use separate callbacks.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:probe_growth with the settings below.
	event
		// ID, builder type.
		.create('kubejs:probe_growth', 'crop')
		// Maximum age, shape callback.
		.age(5, builder => {
			// Stage, min X, min Y, min Z, max X, max Y, max Z.
			builder.shape(0, 0, 0, 0, 16, 4, 16)
			// Stage, min X, min Y, min Z, max X, max Y, max Z.
			builder.shape(2, 0, 0, 0, 16, 8, 16)
		})
		.bonemeal(ctx => 2)
		.growTick(ctx => 100)
})
```

## What it does

This crop has six ages, from 0 to 5. Bone meal adds two stages until the crop reaches age 5. With `growTick(ctx => 100)`, a random tick advanced the crop by one stage in each immature case below. The two columns show separate actions starting at the same age.

| Starting age | After bone meal | After one random tick |
| --- | --- | --- |
| 0 | 2 | 1 |
| 2 | 4 | 3 |
| 4 | 5 | 5 |
| 5 | 5 | 5 |

At age 5 the crop stops accepting bone meal. The outline reaches a quarter of a block at age 0 and half a block at age 2.

[Keep a crop at its current age](block-crop-static.md)
