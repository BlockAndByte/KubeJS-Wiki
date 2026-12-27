---
title: "Use the built-in thin fluid textures"
topic_id: core.startup.thin-fluid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.thin-fluid.example1
---

Save this in `kubejs/startup_scripts/thin-fluid.js`. Restart the server.

## Syntax

`event.create(id).thinTexture(rgb)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'juice'` | Registry name for the new entry. |
| `rgb` | `0x00ff00` | Tint applied to the thin fluid texture. |

`.thinTexture(rgb)` selects the thin textures and supplies their tint.

## Example

```javascript
// Choose the fluid registry and provide a callback.
StartupEvents.registry('fluid', event => {
	// Register juice and select the green thin texture preset.
	event.create('juice').thinTexture(0x00ff00)
})
```

### Example with optional settings

Replace `event.create('juice')` with the following expression. Keep the rest of the chain in place.

`event.create('juice').density(1400).temperature(355).viscosity(2300)`

- `.density(1400)` Sets fluid density to 1,400.
- `.temperature(355)` Sets fluid temperature to 355.
- `.viscosity(2300)` Sets fluid viscosity to 2,300.

## What it does

The client selected the thin still and flow texture IDs with a green tint. Both PNGs were available to the resource manager.

## Issues

> The separate `builtinTextures()` helper selected missing files under `kubejs:fluid/`. The `thinTexture()` example uses the bundled files under `kubejs:block/`.
