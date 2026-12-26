---
title: "Extend an inherited entity calculation"
topic_id: addon.entityjs.extend-an-inherited-entity-calculation
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.extend-an-inherited-entity-calculation.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_extend-an-inherited-entity-calculation.js`. Restart Minecraft.

## Syntax

`override(method, callback)` supplies a replacement calculation. `context.superCall()` calls the inherited implementation.

## Example

```javascript
// Extend the pig’s normal fall distance by two.
StartupEvents.registry('entity_type', event => {
	// Supply the ID, vanilla class and setup callback.
	const pig = event.createCustom('kubejs:hill_pig', 'net.minecraft.world.entity.animal.Pig', builder => {})
	pig.setRendererFromType('minecraft:pig')
	// Include the empty parameter list and call the inherited calculation before adding two.
	pig.override('getMaxFallDistance()', context => context.superCall() + 2)
})
```

## What it does

The custom pig reported a maximum fall distance two above a vanilla pig’s value. No entity had to fall for this comparison.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
