---
title: "Select a walking animation for a custom cow"
topic_id: addon.entityjs.select-a-walking-animation-for-a-custom-cow
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.select-a-walking-animation-for-a-custom-cow.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_select-a-walking-animation-for-a-custom-cow.js`. Restart Minecraft.

## Syntax

`addAnimationController(name, transitionTicks, predicate)` evaluates an animation state. `thenLoop(animation)` requests a loop. Supply the named animation in the model’s animation file.

## Example

```javascript
// Register a controller that selects a walking loop while moving.
StartupEvents.registry('entity_type', event => {
	// Supply the ID, base entity class and modification callback.
	const mob = event.createCustom('kubejs:classanim', 'net.minecraft.world.entity.animal.Cow', builder => {})
	// Supply the controller name, transition ticks and animation predicate.
	mob.addAnimationController('pace', 0, state => {
		if (!state.isMoving()) return false
		state.thenLoop('animation.walk')
		return true
	})
})
```

## What it does

The registered controller returned continue for a moving state and stop for a stationary state. The test supplied both states directly without rendering the entity.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
