---
title: "Configure pointed dripstone"
topic_id: addon.worldjs.configure-pointed-dripstone
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-pointed-dripstone.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-pointed-dripstone.js`. Restart Minecraft.

## Syntax

`chanceOfTallerDripstone(chance)` sets the probability of a taller spike. The three spread settings control the successive spread chances.

## Example

```javascript
// Register a pointed dripstone configuration.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Supply a new feature ID and the pointed dripstone builder.
	event.create('kubejs:sample_pointed_dripstone', 'pointed_dripstone')
		.chanceOfTallerDripstone(0.25)
		.chanceOfDirectionalSpread(0.5)
		.chanceOfSpreadRadius2(0.25)
		.chanceOfSpreadRadius3(0.125)
})
```

## What it does

The feature stored a taller spike chance of 25% and a directional spread chance of 50%. The check reads back the registered configuration. Placing it in a biome is a separate step.

## Issues

> Both spread radii used the radius-three value. The example stored 12.5% for both. A second check used 75% and 50% and stored 50% for both.
