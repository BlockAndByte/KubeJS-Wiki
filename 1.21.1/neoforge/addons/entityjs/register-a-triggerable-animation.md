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

`event.create(id, type).addTriggerableAnimationController(controller, ticks, animation, trigger, mode)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:signal_cow'` | Registry name for the new entry. |
| `type` | `'minecraft:cow'` | Uses the cow as the base entity type. |
| `controller` | `'action'` | Identifies the controller that handles this trigger. |
| `ticks` | `0` | Duration of the transition between animations in ticks. |
| `animation` | `'animation.wave'` | Animation to play when triggered. |
| `trigger` | `'wave'` | Trigger name used to start this animation. |
| `mode` | `'play_once'` | Playback behavior of the animation. |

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
