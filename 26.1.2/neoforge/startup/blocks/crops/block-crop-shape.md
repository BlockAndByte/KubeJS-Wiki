---
title: Set a crop outline
topic_id: core.startup.block-crop-shape
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-shape.example
section: Startup scripts
related:
  - core.startup.block-crop-static
  - core.startup.block-crop-no-seeds
  - core.startup.block-crop-soil
  - core.startup.block-crop-growth
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).age(age, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_crop_shape'` | Registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `age` | `3` | Highest growth stage to register for the crop. |
| `callback` | `shapes => { … }` | Defines the shape of the crop at each growth stage. |

`shapes.shape(age, minX, minY, minZ, maxX, maxY, maxZ)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `age` | `0` | Growth stage of the crop. |
| `minX` | `0` | Lower bound on the X axis. |
| `minY` | `0` | Lower bound on the Y axis. |
| `minZ` | `0` | Lower bound on the Z axis. |
| `maxX` | `16` | Upper bound on the X axis. |
| `maxY` | `4` | Upper bound on the Y axis. |
| `maxZ` | `16` | Upper bound on the Z axis. |

`.age(3, callback)` allows ages 0 through 3. The first argument to `shape` selects the stage. The next six give the lower and upper corners in sixteenths of a block.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_shape with the settings below.
	event
		// ID, builder type.
		.create('kubejs:block_crop_shape', 'crop')
		// age: stage, shape callback. shapes.shape: stage, min X, min Y, min Z, max X, max Y, max Z.
		.age(3, shapes => shapes.shape(0, 0, 0, 0, 16, 4, 16))
})
```

## What it does

At age zero the outline reaches 4 of 16 units, a quarter of a block.
