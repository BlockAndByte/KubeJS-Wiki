---
title: "Check whether one mob sees another"
topic_id: core.server.mob-memory
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mob-memory.example1
---

> Use a disposable test world. Use a flat world with a floor at y = −61. Keep the chunk at x = 3, z = 4 loaded.

Save this in `kubejs/server_scripts/mob-memory.js`. Start the server.

## Syntax

`viewer.canEntityBeSeen(target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `target` | Entity whose visibility is being checked. |

`target.canEntityBeSeen(target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `viewer` | Entity whose visibility is being checked. |

`viewer.canEntityBeSeen(target)` checks from the viewer’s perspective. The reverse check can differ.

## Example

```javascript
// Create a villager and a cow when the server loads.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const level = event.server.overworld()
	// Prepare the villager.
	const viewer = level.createEntity('minecraft:villager')
	// Prepare the cow.
	const target = level.createEntity('minecraft:cow')
	// Position the villager using x, y and z.
	viewer.setPosition(3.5, -60, 4.5)
	// Place the cow two blocks east on the same level.
	target.setPosition(5.5, -60, 4.5)
	viewer.spawn()
	target.spawn()

	// Wait 60 ticks before checking visibility in both directions.
	event.server.scheduleInTicks(60, task => {
		console.info('Villager sees cow ' + viewer.canEntityBeSeen(target))
		console.info('Cow sees villager ' + target.canEntityBeSeen(viewer))
		viewer.discard()
		target.discard()
	})
})
```

## What it does

Use a disposable flat world with the chunk at x = 3, z = 4 loaded and a floor at y = −61. The script spawns two mobs and removes them after the check. After 60 ticks in a loaded chunk, `villager.canEntityBeSeen(cow)` returned true. The reverse call returned false. The result depends on which mob you ask, so avoid using this as a general test for an unobstructed path. On the client and server, a player had a clear line of sight to an unspawned pig one block away. The player’s brain had no registered visible-mobs memory. `canEntityBeSeen()` returned false while `hasLineOfSight()` returned true.
