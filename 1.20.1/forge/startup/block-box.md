---
title: "Define a half-height block"
topic_id: core.startup.block-box
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-box.example1
---

Save this in `kubejs/startup_scripts/block-box.js`. Restart the server.

## Syntax

`.box(x1, y1, z1, x2, y2, z2)` takes opposite corners in sixteenths of a block. Height 8 reaches halfway up.

## Example

```javascript
// Select the block registry and provide a builder callback.
StartupEvents.registry('block', event => {
	// Create a tile and set its properties and shared tag.
	event.create('tile').hardness(2).resistance(7).lightLevel(0.6).requiresTool().tagBoth('kubejs:tiles')
		// Supply the minimum x, y, z and maximum x, y, z on a 16-unit grid.
		.box(0,0,0,16,8,16)
})
```

## What it does

The tile collision box extended across the full width and depth and reached half a block in height. Both item and block carried the tiles tag. The light level of 0.6 gave light emission 9.
