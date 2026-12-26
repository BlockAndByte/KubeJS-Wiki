---
title: Replace a mob's goals
topic_id: addon.entityjs.replace-a-mobs-goals
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.replace-a-mobs-goals.example
section: Addons
---

Put this example in `kubejs/server_scripts/`.

## Syntax

`event.removeAllGoals()`

In `EntityJSEvents.addGoalSelectors`, select pigs and call `event.removeAllGoals()` before adding the swimming goal with priority zero.

## Example

```javascript
// Handle EntityJSEvents.addGoalSelectors with the callback below.
// Type, configuration callback.
EntityJSEvents.addGoalSelectors('minecraft:pig', event => {
	// Remove all goals using the values below.
	event.removeAllGoals()
	// Float swim using the values below.
	event.floatSwim(0)
})
```

## What it does

The spawned pig has just the float goal. The cow control retains its normal goals.

## Custom cows in EntityJS 2.4.8

A cow created with the `minecraft:cow` builder also kept just `FloatGoal` after the same two calls. Vanilla goals no longer returned after the callback in this test. The unmodified cow retained eight goals.
