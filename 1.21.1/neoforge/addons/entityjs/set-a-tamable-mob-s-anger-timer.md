---
title: "Set a tamable mob’s anger timer"
topic_id: addon.entityjs.set-a-tamable-mob-s-anger-timer
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.set-a-tamable-mob-s-anger-timer.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_set-a-tamable-mob-s-anger-timer.js`. Restart Minecraft.

## Syntax

`pet.setRemainingPersistentAngerTime(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `100` | Number of ticks the entity remains angry. |

`setRemainingPersistentAngerTime(ticks)` sets the timer. `stopBeingAngry()` clears the anger state. Register `kubejs:watch_pet` as `entityjs:tamable` in a startup script before using the example. First [register the tamable mob](register-a-tamable-mob.md).

## Example

```javascript
// Set an anger timer on a mob in memory.
PlayerEvents.loggedIn(event => {
	// Create a test entity without adding it to the world.
	const pet = event.level.createEntity('kubejs:watch_pet')
	pet.setRemainingPersistentAngerTime(100)
	console.info('Anger ticks: ' + pet.remainingPersistentAngerTime)
})
```

## What it does

The unspawned test entity reported 100 ticks. Saving and reading its anger state preserved the timer. One explicit anger update reduced it to 99.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
