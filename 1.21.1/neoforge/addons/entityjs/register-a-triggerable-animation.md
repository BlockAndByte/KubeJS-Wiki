---
title: "Register a triggerable animation"
topic_id: addon.entityjs.register-a-triggerable-animation
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-triggerable-animation.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-triggerable-animation.js`. Restart Minecraft.

## Syntax

`addTriggerableAnimationController(controller, ticks, animation, trigger, mode)` maps a trigger ID to an animation. Use `triggerAnim(controller, trigger)` and `stopTriggeredAnim(controller, trigger)` on the entity.

## Example

```javascript
// Register a custom cow with one triggerable animation.
StartupEvents.registry('entity_type', event => {
	// Supply the new ID and the cow builder.
	event.create('kubejs:signal_cow', 'minecraft:cow')
		// Set the controller name, transition ticks, animation name, trigger ID and playback mode.
		.addTriggerableAnimationController('action', 0, 'animation.wave', 'wave', 'play_once')
})
```

## What it does

On the client, the controller ignored an unknown trigger, selected the animation for `wave` and cleared it on stop. This example registers the controller. Visible playback needs matching model and animation resources.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
