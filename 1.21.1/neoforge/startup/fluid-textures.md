---
title: "Choose still and flowing fluid textures"
topic_id: core.startup.fluid-textures
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-textures.example1
---

Save this in `kubejs/startup_scripts/fluid-textures.js`. Restart Minecraft and open a world.

## Syntax

`stream.stillTexture(still).flowingTexture(flowing).tint(rgb).translucent()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `still` | `'minecraft:block/water_still'` | Source sprite for still fluid. |
| `flowing` | `'minecraft:block/water_flow'` | Texture resource used while the fluid flows. |
| `rgb` | `0x0000FF` | Combined red, green and blue tint. |

## Example

```javascript
// Register a fluid at startup.
StartupEvents.registry('fluid', event => {
	// Start a new fluid named blue_stream.
	const stream = event.create('blue_stream')
	// Use vanilla water sprites and tint them blue.
	stream.stillTexture('minecraft:block/water_still')
		.flowingTexture('minecraft:block/water_flow')
		.tint(0x0000FF)
		.translucent()
})
```

### Example with optional settings

Replace `event.create('blue_stream')` with the following expression. Keep the rest of the chain in place.

`event.create('blue_stream').noBucket()`

- `.noBucket()` Skips automatic bucket registration.

## What it does

The builder uses the two water sprites as inputs. `tint(0x0000FF)` selects blue. The client looks up generated sprites in the block atlas.

| Fluid state | Sprite found in the atlas |
| --- | --- |
| Still | `kubejs:block/generated/blue_stream_still` |
| Flowing | `kubejs:block/generated/blue_stream_flow` |

The source and generated IDs differ even when the fluid uses vanilla textures.

In the world, the blue source spread across a sandstone platform. Both the source and the flowing surface showed the blue tint.

## Related tasks

- [Configure fluid behavior](fluid-behavior.md)
- [Adjust flow distance](fluid-flow-distance.md)
