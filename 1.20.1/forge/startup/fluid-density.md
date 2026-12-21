---
title: "Check lighter-than-air behavior"
topic_id: core.startup.fluid-density
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-density.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fluid-density.js`

Run only one syrup registration example at a time. They reuse the same fluid ID.

## Syntax

`.density(value)` sets the density. The negative value belongs to the light fluid.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('fluid', event => {
	event
		.create('syrup')
		.density(1400)
		.temperature(355)
		.viscosity(2300)
		.luminosity(7)
		.rarity('rare')
		.tag('kubejs:liquids')
	// Give light a negative density and omit its bucket and block.
	event.create('light').density(-100).noBucket().noBlock()
	// Register gaseous mist without a block or bucket.
	event.create('mist').gaseous().noBlock().noBucket()
})
```

## What it does

The fluid with negative density reported true for `isLighterThanAir()`. Its positive-density control reported false.

## Issues

> Calling `gaseous()` without changing density left the Forge fluid type reporting false. This test reads the flag only and makes no claim about flow direction.
