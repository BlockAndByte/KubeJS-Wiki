---
title: "Configure a portal frame"
topic_id: addon.portaljs.configure-a-portal-frame
kind: guide
addon_id: portaljs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.portaljs.configure-a-portal-frame.example1
---

Requires [PortalJS 1.21.1-1.2.0](overview.md).

Save this in `kubejs/startup_scripts/portaljs_configure-a-portal-frame.js`. Restart Minecraft.

## Syntax

`forcedSize(width, height)` fixes the dimensions. `returnDim(id, restrictIgnition)` optionally restricts the source. `tint` accepts a packed color or three channels.

## Example

```javascript
// Register four portal frames for the Nether.
PortalEvents.register(event => {
	// Use a three-block width and four-block height for the gold frame.
	event.create().frameBlock('minecraft:gold_block').forcedSize(3, 4)
		.lightWithWater()
		.setDestination('minecraft:the_nether')
		.returnDim('minecraft:overworld')
		.tint(0x336699)
	// Use flint as the activator and consume one on ignition.
	event.create().frameBlock('minecraft:iron_block').lightWithItem('minecraft:flint', item => item.shrink(1))
		.setDestination('minecraft:the_nether')
		// Set the return dimension and restrict ignition to that dimension.
		.returnDim('minecraft:overworld', true)
		// Set the red, green and blue channels.
		.tint(51, 102, 153)
	// Set a water ignition source on the diamond frame.
	event.create().frameBlock('minecraft:diamond_block').lightWithFluid('minecraft:water')
		.setDestination('minecraft:the_nether')
		// Set the red, green and blue channels.
		.tintColor(51, 102, 153)
	// Select a single activation item for the emerald frame.
	event.create().frameBlock('minecraft:emerald_block').lightWithItem('minecraft:stick')
		.setDestination('minecraft:the_nether')
})
```

## What it does

The gold frame stored width 3, height 4, the Nether destination and the overworld return dimension. The three color forms stored matching values. This checks registration only.
