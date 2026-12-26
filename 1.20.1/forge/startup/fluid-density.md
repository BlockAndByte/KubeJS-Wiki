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

`event.create(id).density(value).temperature(value).viscosity(viscosity).luminosity(luminosity).rarity(rarity).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'syrup'` | Registry name for the new entry. |
| `density.value` | `1400` | Sets the fluid density. |
| `temperature.value` | `355` | Temperature assigned to the entry. |
| `viscosity` | `2300` | Resistance of the fluid to flow. |
| `luminosity` | `7` | Light level emitted by the fluid. |
| `rarity` | `'rare'` | Rarity assigned to the entry. |
| `tag` | `'kubejs:liquids'` | Identifies the tag. |

`event.create(id).density(value).noBucket().noBlock()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'light'` | Registry name for the new entry. |
| `value` | `-100` | Sets the fluid density. |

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
