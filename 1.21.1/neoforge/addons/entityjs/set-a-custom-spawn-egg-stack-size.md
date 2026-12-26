---
title: "Set a custom spawn egg stack size"
topic_id: addon.entityjs.set-a-custom-spawn-egg-stack-size
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-a-custom-spawn-egg-stack-size.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-a-custom-spawn-egg-stack-size.js`. Restart Minecraft.

## Syntax

`eggItem(callback)` configures the spawn egg associated with a custom entity. `maxStackSize(count)` sets the stack limit.

## Example

```javascript
// Configure the spawn egg for a custom pig.
StartupEvents.registry('entity_type', event => {
	// Give the entity an ID, the vanilla pig class and a setup callback.
	const pig = event.createCustom('kubejs:trail_pig', 'net.minecraft.world.entity.animal.Pig', builder => {})
	pig.setRendererClass('net.minecraft.client.renderer.entity.PigRenderer')
	pig.immuneTo('minecraft:cactus')
	pig.eggItem(egg => {
		egg.maxStackSize(8)
	})
})
```

## What it does

The custom pig had one matching egg item with a stack limit of eight. Cactus was excluded from its dangerous blocks. The renderer was registered without a visual check.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
