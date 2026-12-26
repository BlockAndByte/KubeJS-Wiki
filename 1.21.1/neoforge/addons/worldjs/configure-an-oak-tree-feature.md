---
title: "Configure an oak tree feature"
topic_id: addon.worldjs.configure-an-oak-tree-feature
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-an-oak-tree-feature.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-an-oak-tree-feature.js`. Restart Minecraft.

## Syntax

`trunkProvider` and `foliageProvider` choose blocks. `trunkPlacer` and `foliagePlacer` choose their shapes. `minimumSize` sets the space the tree needs.

## Example

```javascript
// Register an oak feature with a custom trunk and leaf canopy.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Load the vanilla provider for each block state.
	const State = Java.loadClass('net.minecraft.world.level.levelgen.feature.stateproviders.BlockStateProvider')
	// Use a straight trunk.
	const Trunk = Java.loadClass('net.minecraft.world.level.levelgen.feature.trunkplacers.StraightTrunkPlacer')
	// Use a rounded canopy.
	const Canopy = Java.loadClass('net.minecraft.world.level.levelgen.feature.foliageplacers.BlobFoliagePlacer')
	// Define the clearance required around the tree.
	const Size = Java.loadClass('net.minecraft.world.level.levelgen.feature.featuresize.TwoLayersFeatureSize')
	// Add vines along the trunk.
	const Vines = Java.loadClass('net.minecraft.world.level.levelgen.feature.treedecorators.TrunkVineDecorator')
	// Read the vanilla log, leaves and soil blocks.
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Supply the new feature ID and the vanilla tree type.
	event.create('kubejs:hill_oak', 'minecraft:tree')
		.trunkProvider(State.simple(Blocks.OAK_LOG.defaultBlockState()))
		// Set the base height and two random height additions.
		.trunkPlacer(new Trunk(5, 2, 0))
		.foliageProvider(State.simple(Blocks.OAK_LEAVES.defaultBlockState()))
		// Set the radius, vertical offset and canopy height.
		.foliagePlacer(new Canopy(2, 0, 3))
		// Set the height boundary and clearance below and above it.
		.minimumSize(new Size(2, 0, 1))
		.dirtProvider(State.simple(Blocks.COARSE_DIRT.defaultBlockState()))
		.decorators([Vines.INSTANCE])
		.forceDirt()
		.ignoreVines()
})
```

## What it does

The registered feature stored an oak trunk with base height five, oak leaves, coarse dirt and a trunk vine decorator. The settings were read before placement.
