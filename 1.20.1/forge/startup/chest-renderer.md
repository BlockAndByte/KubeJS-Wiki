---
title: "Register a chest renderer provider"
topic_id: core.startup.chest-renderer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.chest-renderer.example1
---

Save this in `kubejs/startup_scripts/chest-renderer.js`. Restart the server.

## Syntax

`event.registerBlockEntityRenderer(type, provider)`

Pass the chest block entity type and construct the renderer from the supplied context.

## Example

```javascript
// Register renderers when the client initializes.
ClientEvents.init(event=>{
	// Load the block entity type registry constants.
	const Tile=Java.loadClass('net.minecraft.world.level.block.entity.BlockEntityType')
	// Load the vanilla chest renderer class.
	const Chest=Java.loadClass('net.minecraft.client.renderer.blockentity.ChestRenderer')
	// Pass the chest block entity type and a factory for its renderer.
	event.registerBlockEntityRenderer(Tile.CHEST,ctx=>{
		// Construct a renderer with the supplied context.
		const renderer=new Chest(ctx)
		return renderer
	})
})
```

## What it does

The client called the provider during initialization and constructed a vanilla chest renderer. This checks provider delivery and construction only.
