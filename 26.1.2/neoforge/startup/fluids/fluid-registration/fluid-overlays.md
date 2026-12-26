---
title: Set a fluid’s screen and block overlays
topic_id: core.startup.fluid-overlays
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-overlays.example
section: Startup scripts
related:
  - core.startup.fluid-fall
  - core.startup.fluid-path
  - core.startup.fluid-adjacent
  - core.startup.fluid-resistance
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'fluid'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).stillTexture(stillTexture).flowingTexture(flowingTexture).bucketColor(bucketColor).translucent().tintFunction(callback).type(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:probe_spring'` | Registry name for the new entry. |
| `stillTexture` | `'minecraft:block/water_still'` | Texture resource used for stationary fluid. |
| `flowingTexture` | `'minecraft:block/water_flow'` | Texture resource used for flowing fluid. |
| `bucketColor` | `Color.rgba(12, 34, 56, 255)` | Tint for the bucket containing this fluid. |
| `tintFunction.callback` | `(state, level, pos, index) => { … }` | Computes the tint applied during rendering. |
| `type.callback` | `type => { … }` | Configures the properties of the fluid type. |

`type.screenOverlayTexture(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `'misc/underwater'` | Location of the resource or file. |

`type.blockOverlayTexture(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:block/water_overlay'` | Identifies the entry. |

`screenOverlayTexture(path)` takes a path without the texture directory or extension. `blockOverlayTexture(id)` takes a block texture identifier.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:probe_spring with the settings below.
	event
		.create('kubejs:probe_spring')
		.stillTexture('minecraft:block/water_still')
		.flowingTexture('minecraft:block/water_flow')
		// Red, green, blue, alpha.
		.bucketColor(Color.rgba(12, 34, 56, 255))
		.translucent()
		// Use the state, level, position and tint index to supply an RGBA color.
		.tintFunction((state, level, pos, index) => Color.rgba(32, 64, 96, 255))
		.type(type => {
			type.screenOverlayTexture('misc/underwater')
			type.blockOverlayTexture('minecraft:block/water_overlay')
		})
})
```

## What it does

Pass the screen texture as `misc/underwater`. KubeJS expands it to `minecraft:textures/misc/underwater.png`. The block overlay keeps the identifier `minecraft:block/water_overlay`.

The fluid uses the still and flowing water texture IDs. The bucket color is RGB (12, 34, 56), while the fluid tint callback returns RGB (32, 64, 96). The registered render type is translucent.

These values describe the registration. The appearance in the client has yet to be checked.

[Configure textures on the fluid type](fluid-type-textures.md)
