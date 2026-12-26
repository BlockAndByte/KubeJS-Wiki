---
title: "Register an animation on a custom cow class"
topic_id: addon.entityjs.register-an-animation-on-a-custom-cow-class
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-an-animation-on-a-custom-cow-class.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-an-animation-on-a-custom-cow-class.js`. Restart Minecraft.

## Syntax

`getAnimatableEntity()` gives access to the controller wrapper. `triggerAnim(controller, trigger)` starts a registered trigger.

## Example

```javascript
// Give a custom cow a triggerable animation controller.
StartupEvents.registry('entity_type', event => {
	// Supply the ID, vanilla base class and builder callback.
	const cow = event.createCustom('kubejs:signal_wrap', 'net.minecraft.world.entity.animal.Cow', builder => {})
	// Supply the controller, transition ticks, animation, trigger and playback mode.
	cow.addTriggerableAnimationController('action', 0, 'animation.wave', 'wave', 'play_once')
})
```

## What it does

The client ignored an unknown trigger, selected the wave trigger and cleared it when stopped. This checks controller state without rendering an animation.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
