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

`event.create().frameBlock(id).forcedSize(width, height).lightWithWater().setDestination(id).returnDim(returnDim).tint(rgb)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `frameBlock.id` | `'minecraft:gold_block'` | Block that forms the portal frame. |
| `width` | `3` | Horizontal size of the area. |
| `height` | `4` | Vertical size of the area. |
| `setDestination.id` | `'minecraft:the_nether'` | Identifies the entry. |
| `returnDim` | `'minecraft:overworld'` | Dimension to return to through the portal. |
| `rgb` | `0x336699` | Combined red, green and blue tint. |

`event.create().frameBlock(id).lightWithItem(item, callback).setDestination(id).returnDim(id, restrictIgnition).tint(red, green, blue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `frameBlock.id` | `'minecraft:iron_block'` | Block that forms the portal frame. |
| `item` | `'minecraft:flint'` | Item or stack to use. |
| `callback` | `item => { … }` | Receives the ignition item. Calling `shrink(1)` here raises a type error. |
| `setDestination.id` | `'minecraft:the_nether'` | Identifies the entry. |
| `returnDim.id` | `'minecraft:overworld'` | Destination for the return trip. |
| `restrictIgnition` | `true` | Controls whether ignition is restricted. |
| `red` | `51` | Intensity of the red channel. |
| `green` | `102` | Intensity of the green channel. |
| `blue` | `153` | Intensity of the blue channel. |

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
	// Use flint as the activator and log the item on ignition.
	event.create().frameBlock('minecraft:iron_block').lightWithItem('minecraft:flint', item => console.info('Ignition item ' + item))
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

The gold frame stored width 3, height 4, the Nether destination and the overworld return dimension. The three color forms stored matching values. Use a 3 by 4 **opening** inside the gold frame. With a 2 by 4 opening, the water stayed in the frame. With a 3 by 4 opening, water activated both the gold and diamond frames. Right-clicking with flint activated the iron frame and logged `Ignition item minecraft:flint`. The player kept the flint. A stick activated the emerald frame.

The tint values matched in the registry. The gold portal looked pale in game, so the stored color alone does not establish the visible hue.
