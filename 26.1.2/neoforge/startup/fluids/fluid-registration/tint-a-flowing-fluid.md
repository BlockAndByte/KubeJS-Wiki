---
title: Tint a custom fluid
topic_id: core.startup.tint-a-flowing-fluid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tint-a-flowing-fluid.example
section: Startup scripts
related:
  - core.startup.fluid-bucket
  - core.startup.fluid-block
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Reuse the water textures for a new fluid. Restart Minecraft to register it.

## Syntax

`event.create(id).stillTexture(stillTexture).flowingTexture(flowingTexture).bucketColor(color).translucent().tintFunction(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:citrus'` | Registry name for the new entry. |
| `stillTexture` | `'minecraft:block/water_still'` | Texture resource used for stationary fluid. |
| `flowingTexture` | `'minecraft:block/water_flow'` | Texture resource used for flowing fluid. |
| `color` | `Color.rgba(255, 128, 0, 255)` | Colour used for rendering. |
| `callback` | `(state, level, pos, index) => { … }` | Computes the tint applied during rendering. |

`.bucketColor(color)` sets the bucket color. `.tintFunction(callback)` returns the tint for the fluid itself.

## Example

```javascript
// Register the fluid
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Tint the fluid and bucket orange
	event.create('kubejs:citrus')
		.stillTexture('minecraft:block/water_still')
		.flowingTexture('minecraft:block/water_flow')
		// Red, green, blue, alpha.
		.bucketColor(Color.rgba(255, 128, 0, 255))
		.translucent()
		// Use the state, level, position and tint index to supply an RGBA color.
		.tintFunction((state, level, pos, index) => Color.rgba(255, 128, 0, 255))
})
```

## What it does

Both the still pool and the flowing surface appear orange. Blocks remain visible through the moving fluid.

## Related tasks

- [Set the texture resources](fluid-type-textures.md)
- [Change viscosity](fluid-viscosity.md)
