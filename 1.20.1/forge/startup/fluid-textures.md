---
title: "Choose still and flowing textures"
topic_id: core.startup.fluid-textures
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-textures.example1
---

Save this in `kubejs/startup_scripts/fluid-textures.js`. Restart the server.

## Syntax

`event.create(id).stillTexture(id).flowingTexture(id).color(color).translucent()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'clear'` | Registry name for the new entry. |
| `stillTexture.id` | `'minecraft:block/water_still'` | Resource identifier of the texture to use. |
| `flowingTexture.id` | `'minecraft:block/water_flow'` | Resource identifier of the texture to use. |
| `color` | `0x0000ff` | Colour used for rendering. |

`.stillTexture(id)` sets the stationary texture. Supply the moving texture with `.flowingTexture(id)`.

## Example

```javascript
// Choose the fluid registry and provide a callback.
StartupEvents.registry('fluid', event => {
	// Register the fluid and select its stationary texture.
	event.create('clear').stillTexture('minecraft:block/water_still')
		.flowingTexture('minecraft:block/water_flow').color(0x0000ff).translucent()
})
```

### Example with optional settings

Replace `event.create('clear')` with the following expression. Keep the rest of the chain in place.

`event.create('clear').density(1400).temperature(355).viscosity(2300)`

- `.density(1400)` Sets fluid density to 1,400.
- `.temperature(355)` Sets fluid temperature to 355.
- `.viscosity(2300)` Sets fluid viscosity to 2,300.

## What it does

The client returned the vanilla still and flowing water textures for this fluid with a blue tint. The check inspected resource names and tint values. The client selected the translucent layer for both the source and flowing forms after `translucent()`. Calling `renderType('cutout')` selected the cutout layer on a second source fluid.

## Related tasks

- [Configure fluid behavior](fluid-properties.md)
- [Omit the bucket and block](fluid-no-bucket.md)
