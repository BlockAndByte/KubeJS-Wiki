---
title: "Define a block shape"
topic_id: core.startup.block-box
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-box.example
section: Startup scripts
related:
  - core.startup.block-item
  - core.startup.block-copy
  - core.startup.block-drop
---

Choose the form that fits your script. Run the examples separately.

## Define a half-height shape

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).box(minX, minY, minZ, maxX, maxY, maxZ)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_box'` | Registry name for the new entry. |
| `minX` | `0` | Lower bound on the X axis. |
| `minY` | `0` | Lower bound on the Y axis. |
| `minZ` | `0` | Lower bound on the Z axis. |
| `maxX` | `16` | Upper bound on the X axis. |
| `maxY` | `8` | Upper bound on the Y axis. |
| `maxZ` | `16` | Upper bound on the Z axis. |

`.box(minX, minY, minZ, maxX, maxY, maxZ)` takes opposite corners in sixteenths of a block. The top face is at 8 out of 16.

### Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_box with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_box').box(0, 0, 0, 16, 8, 16)
})
```

#### Example with optional settings

Replace `event.create('kubejs:block_box')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_box').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

### What it does

The box fills the footprint and reaches half a block high. The outline’s maximum Y is 0.5.

## Define a normalized shape

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).box(minX, minY, minZ, maxX, maxY, maxZ, scaleFrom16)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_box_units'` | Registry name for the new entry. |
| `minX` | `0` | Lower bound on the X axis. |
| `minY` | `0` | Lower bound on the Y axis. |
| `minZ` | `0` | Lower bound on the Z axis. |
| `maxX` | `1` | Upper bound on the X axis. |
| `maxY` | `0.5` | Upper bound on the Y axis. |
| `maxZ` | `1` | Upper bound on the Z axis. |
| `scaleFrom16` | `false` | When enabled, interprets the coordinates on the 0–16 block grid. |

`.box(minX, minY, minZ, maxX, maxY, maxZ, scaleFrom16)` takes the lower and upper corners first. Pass `false` at the end to supply block coordinates directly.

### Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_box_units with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z, scale from 16 units.
	event.create('kubejs:block_box_units').box(0, 0, 0, 1, 0.5, 1, false)
})
```

#### Example with optional settings

Replace `event.create('kubejs:block_box_units')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_box_units').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

### What it does

Passing `false` as the seventh argument makes a height of `0.5` produce a half-block outline.
