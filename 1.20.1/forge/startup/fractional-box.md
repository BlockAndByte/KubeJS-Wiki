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

## What it does

The ledge spans the middle half of the X axis, half the block height and the full Z axis.
