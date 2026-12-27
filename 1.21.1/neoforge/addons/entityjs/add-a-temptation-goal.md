---
title: "Add a temptation goal"
topic_id: addon.entityjs.add-a-temptation-goal
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.add-a-temptation-goal.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_add-a-temptation-goal.js`. Restart Minecraft.

## Syntax

`event.tempt(priority, speed, ingredient, canScare)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `priority` | `3` | Priority relative to other entries. |
| `speed` | `1` | Movement speed while following the tempting item. |
| `ingredient` | `Ingredient.of('minecraft:apple')` | Ingredient to match. |
| `canScare` | `false` | Controls whether sudden movement can frighten the mob. |

`tempt(priority, speed, ingredient, canScare)` adds a goal for following an item.

## Example

```javascript
// Add a temptation goal to pigs.
EntityJSEvents.addGoalSelectors('minecraft:pig', event => {
	// Supply priority, speed, the tempting ingredient and whether movement startles the pig.
	event.tempt(3, 1, Ingredient.of('minecraft:apple'), false)
	console.info('Apple goal added')
})
```

## What it does

Creating a pig triggered the selector callback. A separate selector gained a goal when the method was called. With an apple in hand, the pig approached from about seven blocks away and followed again after the player moved back three blocks. The control pig without this goal stayed at its spawn point throughout the same trial.
