---
title: "Use fractional block bounds"
topic_id: core.startup.fractional-box
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fractional-box.example1
---

Save this in `kubejs/startup_scripts/fractional-box.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).unbreakable().requiresTool(enabled).box(minX, minY, minZ, maxX, maxY, maxZ, scaleFrom16)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ledge'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether collecting drops requires the correct tool. |
| `minX` | `0.25` | Lower bound on the X axis. |
| `minY` | `0` | Lower bound on the Y axis. |
| `minZ` | `0` | Lower bound on the Z axis. |
| `maxX` | `0.75` | Upper bound on the X axis. |
| `maxY` | `0.5` | Upper bound on the Y axis. |
| `maxZ` | `1` | Upper bound on the Z axis. |
| `scaleFrom16` | `false` | When enabled, interprets the coordinates on the 0–16 block grid. |

`.box(x1, y1, z1, x2, y2, z2, false)` uses block units for both corners. Height 0.5 reaches halfway up.

## Example

```javascript
// Select the block registry and provide the callback.
StartupEvents.registry('block', event => {
	// Register the ledge as unbreakable.
	event.create('ledge').unbreakable().requiresTool(false)
		// Give minimum X, Y and Z, maximum X, Y and Z, then false to use block units.
		.box(0.25,0,0,0.75,0.5,1,false)
})
```

### Example with optional settings

Replace `event.create('ledge')` with the following expression. Keep the rest of the chain in place.

`event.create('ledge').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The ledge spans the middle half of the X axis, half the block height and the full Z axis.
