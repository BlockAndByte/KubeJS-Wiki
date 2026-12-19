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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/pig-renderer.js`

```javascript
// Check the vanilla pig renderer provider.
global.pigProviders = 0
ClientEvents.init(event => {
	const Entity = Java.loadClass('net.minecraft.world.entity.EntityType')
	const Tile = Java.loadClass('net.minecraft.world.level.block.entity.BlockEntityType')
	const Pig = Java.loadClass('net.minecraft.client.renderer.entity.PigRenderer')
	const Chest = Java.loadClass('net.minecraft.client.renderer.blockentity.ChestRenderer')
	// Check the vanilla pig renderer provider.
	event.registerEntityRenderer(Entity.PIG, ctx => {
		const renderer = new Pig(ctx)
		global.pigProviders++
		return renderer
	})
	// Check the vanilla pig renderer provider.
	event.registerBlockEntityRenderer(Tile.CHEST, ctx => {
		const renderer = new Chest(ctx)
		console.info('CORE1201 renderer chest END')
		return renderer
	})
})
```

## What it does

A spawned pig was present on the client and had a renderer.

## Issues

When the startup script registered a replacement provider for the vanilla pig with `event.registerEntityRenderer()`, its invocation count stayed at zero through the check on client tick 60. This result is specific to the pig replacement test.
