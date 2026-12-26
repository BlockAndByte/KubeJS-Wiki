---
title: Create ground navigation for a mob
topic_id: addon.entityjs.entityjs-navigation
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-navigation.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect a navigation object for a pig without spawning the animal.

## Syntax

`EntityJSUtils.createGroundPathNavigation(mob, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `pig` | Mob whose movement the controller manages. |
| `level` | `event.player.level` | World where the operation takes place. |

`EntityJSUtils.createGroundPathNavigation(mob, level)` builds a navigator. Read `navigation.done` to check whether it has an active route.

## Example

```javascript
// Prepare a navigation object when a player joins.
PlayerEvents.loggedIn(event => {
	// Create a pig without adding it to the world.
	const pig = event.player.level.createEntity('minecraft:pig')
	// Construct ground navigation without requesting a route.
	// Mob, level.
	const navigation = EntityJSUtils.createGroundPathNavigation(pig, event.player.level)
	console.info('Ground navigation idle ' + navigation.done)
})
```

## What it does

The new navigator has no active route. The script does not spawn a pig or replace its navigation. To request a route, call `navigation.createPath` with the three block coordinates followed by zero. The two-argument form with a block position was ambiguous in this version. On a clear strip of stone, ground, flying, wall-climbing and amphibious navigators found a route four blocks ahead. The water navigator returned no path on dry stone.

In a separate check, a pig accepted both ground and water navigators without spawning. Creating a navigator alone does not show that the mob can follow a route. See [the water path check](entityjs-water-route.md).
