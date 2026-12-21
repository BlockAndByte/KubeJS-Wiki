---
title: "Check the vanilla pig renderer provider"
topic_id: core.startup.pig-renderer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.pig-renderer.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/pig-renderer.js`

## Syntax

`event.registerEntityRenderer(type, provider)`

Supply the pig type and construct its renderer from the context. The separate chest provider logs its own invocation.

## Example

```javascript
// Check the vanilla pig renderer provider.
global.pigProviders = 0
// Register both providers during client initialization.
ClientEvents.init(event => {
	// Access the pig entity type.
	const Entity = Java.loadClass('net.minecraft.world.entity.EntityType')
	// Access the chest block entity type.
	const Tile = Java.loadClass('net.minecraft.world.level.block.entity.BlockEntityType')
	// Load the pig renderer.
	const Pig = Java.loadClass('net.minecraft.client.renderer.entity.PigRenderer')
	// Load the chest renderer.
	const Chest = Java.loadClass('net.minecraft.client.renderer.blockentity.ChestRenderer')
	// Check the vanilla pig renderer provider.
	event.registerEntityRenderer(Entity.PIG, ctx => {
		// Construct a pig renderer before counting the invocation.
		const renderer = new Pig(ctx)
		global.pigProviders++
		return renderer
	})
	// Check the vanilla pig renderer provider.
	event.registerBlockEntityRenderer(Tile.CHEST, ctx => {
		// Construct a chest renderer for comparison.
		const renderer = new Chest(ctx)
		console.info('renderer chest')
		return renderer
	})
})
```

## What it does

A spawned pig was present on the client and had a renderer.

## Issues

> When the startup script registered a replacement provider for the vanilla pig with `event.registerEntityRenderer()`, its invocation count stayed at zero through the check on client tick 60. This result is specific to the pig replacement test.
