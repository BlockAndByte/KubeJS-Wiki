---
title: Check a swimming route
topic_id: addon.entityjs.entityjs-water-route
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-water-route.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Pass a submerged mob and destination coordinates to this helper to check whether a water route reaches the destination.

## Syntax

`EntityJSUtils.createWaterBoundPathNavigation(entity, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `mob` | Entity to use for this operation. |
| `level` | `mob.level` | World where the operation takes place. |

`EntityJSUtils.createWaterBoundPathNavigation(mob, mob.level)` Mob, level.

## Example

```javascript
// Check a route without changing the mob’s own navigation.
function canSwimTo(mob, x, y, z) {
	// Build a separate water navigator for this mob.
	// Mob, level.
	const navigator = EntityJSUtils.createWaterBoundPathNavigation(mob, mob.level)
	// Request a route to the exact target block.
	// X, target Y, target Z, accuracy.
	const route = navigator.createPath(x, y, z, 0)
	return route != null && route.canReach()
}
```

## What it does

The helper returned true for a cod with four blocks of open water ahead and false for a target beyond the water. It checks a path without moving the mob. Defining the helper alone has no effect until a script calls it.
