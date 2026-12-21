---
title: Select a nearby cow as a target
topic_id: addon.entityjs.entityjs-target
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-target.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the nearest-target goal without providing a custom search box.

## Syntax

`event.nearestAttackableTarget(priority, targetClass, randomInterval, mustSee, mustReach, conditions)` selects cows as potential targets. This overload omits the [custom search box](entityjs-target-box.md).

## Example

```javascript
// Add a cow target selector to pigs.
// Type, configuration callback.
EntityJSEvents.addGoals('minecraft:pig', event => {
	// Use the cow class and leave the additional target filter empty.
	const Cow = Java.loadClass('net.minecraft.world.entity.animal.cow.Cow')
	// Use the goal’s standard search area.
	// Priority, target class, random interval, must see, must reach, target conditions.
	event.nearestAttackableTarget(1, Cow, 0, false, false, null)
})
```

## What it does

Pigs two and six blocks away both selected the same cow. The six-block result differed from the version with a three-block search box. Selecting a target does not give the pig an attack goal.
