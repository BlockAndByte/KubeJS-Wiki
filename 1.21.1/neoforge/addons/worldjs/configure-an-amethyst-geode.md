---
title: "Configure an amethyst geode"
topic_id: addon.worldjs.configure-an-amethyst-geode
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-an-amethyst-geode.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-an-amethyst-geode.js`. Restart Minecraft.

## Syntax

`blocks(palette)` selects materials, `layers(settings)` defines the layers and `crack(settings)` controls the crack.

## Example

```javascript
// Register a configured amethyst geode.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Load the three WorldJS configuration types.
	const load = name => Java.loadClass('io.github.notenoughmail.worldjs.builders.cf.GeodeConfigurationBuilder$Geode' + name)
	// Choose the block palette type.
	const Palette = load('Blocks')
	// Load the layer spacing type.
	const Layers = load('Layers')
	// Load the crack settings type.
	const Crack = load('Crack')
	// Supply a feature ID and the geode builder.
	event.create('kubejs:amethyst_sample', 'geode')
		// Set the filling, inner layer, alternate layer, middle, shell, crystals and two exclusion tags.
		.blocks(new Palette(
			'minecraft:air',
			'minecraft:amethyst_block',
			'minecraft:budding_amethyst',
			'minecraft:calcite',
			'minecraft:smooth_basalt',
			['minecraft:amethyst_cluster'],
			'minecraft:features_cannot_replace',
			'minecraft:geode_invalid_blocks'
		))
		// Set the filling, inner, middle and outer layer values.
		.layers(new Layers(1.5, 2.5, 3.5, 4.5))
		// Supply the crack chance, base size and point offset.
		.crack(new Crack(0.5, 2, 2))
		.distributionPoints(4)
		.invalidBlocksThreshold(2)
		.maxGenOffset(12)
		.minGenOffset(-12)
		.noiseMultiplier(0.125)
		.outerWallDistance(5)
		.pointOffset(2)
		.useAlternativeLayer0Chance(0.25)
		.usePotentialPlacementsChance(0.5)
})
```

## What it does

The registered definition used an amethyst inner layer, calcite middle and smooth basalt shell. The crack chance was 50%. This defines a feature without adding it to a biome.
