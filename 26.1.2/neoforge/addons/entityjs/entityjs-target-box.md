---
title: Limit target selection to a search box
topic_id: addon.entityjs.entityjs-target-box
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-target-box.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Give pigs a target selector that looks for a cow inside a box centered on the pig.

## Syntax

`event.nearestAttackableTarget(priority, targetClass, randomInterval, mustSee, mustReach, conditions, box)` selects cows as potential targets. The last argument limits the search to three blocks horizontally and two vertically from the pig.

## Example

```javascript
// Register a target selector for pigs.
// Type, configuration callback.
EntityJSEvents.addGoals('minecraft:pig', event => {
	// Select the vanilla cow class.
	const Cow = Java.loadClass('net.minecraft.world.entity.animal.cow.Cow')
	// Search three blocks horizontally and two blocks vertically from the pig.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	const box = AABB.of(-3, -2, -3, 3, 2, 3)
	// Search without an extra filter or a line-of-sight requirement.
	// Priority, target class, random interval, must see, must reach, target conditions, radius.
	event.nearestAttackableTarget(1, Cow, 0, false, false, null, box)
})
```

## What it does

A pig selected a cow two blocks away. A pig six blocks from the same cow had no target. This sets a target without adding an attack goal.
