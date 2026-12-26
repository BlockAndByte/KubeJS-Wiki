---
title: "Create ground navigation for a mob"
topic_id: addon.entityjs.create-ground-navigation-for-a-mob
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.create-ground-navigation-for-a-mob.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_create-ground-navigation-for-a-mob.js`. Restart Minecraft.

## Syntax

`EntityJSUtils.createGroundPathNavigation(mob, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `pig` | Mob whose movement the controller manages. |
| `level` | `level` | World where the operation takes place. |

`createGroundPathNavigation(mob, level)` builds a navigation object. Creating it does not install it on the mob.

## Example

```javascript
// Create a ground navigation helper without spawning the pig.
ServerEvents.loaded(event => {
	// Use the server's overworld for the test entity.
	const level = event.server.overworld()
	// Create a pig in memory.
	const pig = level.createEntity('minecraft:pig')
	// Supply the mob and the level where it would navigate.
	const path = EntityJSUtils.createGroundPathNavigation(pig, level)
	console.info('Ground path ready: ' + (path != null))
})
```

## What it does

The helper returned a ground navigation object. The flying, wall-climbing, water and amphibious factories each returned their corresponding navigation type. This checks construction only.
