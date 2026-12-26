---
title: "Configure a custom mob’s brain"
topic_id: addon.entityjs.configure-a-custom-mob-s-brain
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.configure-a-custom-mob-s-brain.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_configure-a-custom-mob-s-brain.js`. Restart Minecraft.

## Syntax

`EntityJSEvents.buildBrainProvider(entity, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'kubejs:thinker'` | Entity type whose AI is configured. |
| `callback` | `event => { … }` | Runs when `EntityJSEvents.buildBrainProvider` fires. |

`EntityJSEvents.buildBrain(entity, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'kubejs:thinker'` | Entity type whose AI is configured. |
| `callback` | `event => { … }` | Runs when `EntityJSEvents.buildBrain` fires. |

First [register the mob](register-a-mob-for-brain-events.md) named `kubejs:thinker` with the `entityjs:mob` builder in startup scripts. `buildBrainProvider` adds memory and sensor types. `buildBrain` configures activities.

## Example

```javascript
// Set up memory and a player sensor for the registered thinker mob.
EntityJSEvents.buildBrainProvider('kubejs:thinker', event => {
	event.addMemory('minecraft:home')
	event.addSensor('minecraft:nearest_players')
})

// Set up activities for the same mob.
EntityJSEvents.buildBrain('kubejs:thinker', event => {
	// Supply the starting priority and the list of core behaviors.
	event.coreActivity(0, [])
	// Supply the starting priority and the idle behavior list.
	event.idleActivity(1, [])
	// Supply the activity ID, starting priority and behavior list.
	event.addActivity('minecraft:rest', 2, [event.behaviors.sleepInBed()])
})
```

## What it does

The mob stored a home position and exposed player sensor memory. Its brain switched to rest and back to idle with the core activity active. The check did not simulate sleeping in a bed.
