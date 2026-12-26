---
title: "Trigger an animation on an EntityJS projectile"
topic_id: addon.entityjs.trigger-an-animation-on-an-entityjs-projectile
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.trigger-an-animation-on-an-entityjs-projectile.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_trigger-an-animation-on-an-entityjs-projectile.js`. Restart Minecraft.

## Syntax

`event.create(id, type).noItem().addTriggerableAnimationController(name, ticks, animation, trigger, mode).addAnimationController(name, transition, callback).addKeyAnimationController(name, transition, callback, sound, particle, instruction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:signal_bolt'` | Registry name for the new entry. |
| `type` | `'entityjs:geckolib_projectile'` | Selects the builder type. |
| `addTriggerableAnimationController.name` | `'action'` | Name that identifies this animation controller. |
| `ticks` | `0` | Duration of the transition between animations in ticks. |
| `animation` | `'animation.wave'` | Animation to play when triggered. |
| `trigger` | `'wave'` | Trigger name used to start this animation. |
| `mode` | `'play_once'` | Playback behavior of the animation. |
| `addAnimationController.name` | `'idle'` | Name that identifies this animation controller. |
| `addAnimationController.transition` | `0` | Transition length in ticks. |
| `addAnimationController.callback` | `state => { … }` | Evaluates the animation state for the controller. |
| `addKeyAnimationController.name` | `'events'` | Name that identifies this animation controller. |
| `addKeyAnimationController.transition` | `0` | Transition length in ticks. |
| `addKeyAnimationController.callback` | `state => { … }` | Evaluates the animation state for the controller. |
| `sound` | `sound => { … }` | Handles the sound keyframe. |
| `particle` | `particle => { … }` | Handles the particle keyframe. |
| `instruction` | `instruction => { … }` | Handles the instruction keyframe. |

`addTriggerableAnimationController(name, ticks, animation, trigger, mode)` maps a trigger to an animation. Supply matching animation assets before rendering.

## Example

```javascript
// Register an animated projectile without an item.
StartupEvents.registry('entity_type', event => {
	// Supply the projectile ID and the animated projectile type.
	event.create('kubejs:signal_bolt', 'entityjs:geckolib_projectile')
		.noItem()
		// Supply the controller, transition ticks, animation, trigger and playback mode.
		.addTriggerableAnimationController('action', 0, 'animation.wave', 'wave', 'play_once')
		// Supply a controller name, transition ticks and an inactive predicate.
		.addAnimationController('idle', 0, state => false)
		// Supply a name, transition ticks, predicate, sound, particle and instruction listeners.
		.addKeyAnimationController('events', 0, state => false, sound => {}, particle => {}, instruction => {})
})
```

## What it does

Three controllers registered. The client ignored a missing trigger, selected the wave animation through both trigger methods and cleared it after each stop. This verifies controller state without visible playback.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
