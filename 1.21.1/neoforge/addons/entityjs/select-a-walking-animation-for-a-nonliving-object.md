---
title: "Select a walking animation for a nonliving object"
topic_id: addon.entityjs.select-a-walking-animation-for-a-nonliving-object
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.select-a-walking-animation-for-a-nonliving-object.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_select-a-walking-animation-for-a-nonliving-object.js`. Restart Minecraft.

## Syntax

`mob.addAnimationController(name, transitionTicks, predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'pace'` | Name that identifies this animation controller. |
| `transitionTicks` | `0` | Transition time between animations, in ticks. |
| `predicate` | `state => { … }` | Chooses the animation state while the controller runs. |

`state.thenLoop(animation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `animation` | `'animation.walk'` | Animation to repeat. |

`addAnimationController(name, transitionTicks, predicate)` evaluates an animation state. `thenLoop(animation)` requests a loop. Supply the named animation in the model’s animation file.

## Example

```javascript
// Register a controller that selects a walking loop while moving.
StartupEvents.registry('entity_type', event => {
	// Supply the ID and builder type.
	const mob = event.create('kubejs:objectanim', 'entityjs:nonliving')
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
