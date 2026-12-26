---
title: Find an entity after changing dimensions
topic_id: core.planned.cross-dimension-transfer
kind: guide
folders:
  - server_scripts
examples:
  - core.planned.cross-dimension-transfer.example
section: Server scripts
script_folder: server
related:
  - core.server.entity-types
  - core.server.entity-team
  - core.server.entity-alias-same-team
  - core.server.read-custom-mob-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a fresh disposable world with no existing forced chunks. This script temporarily loads a five-by-five area of Nether chunks near the origin. The script creates a chicken, moves it to the Nether and removes it.

This runs on each login. The last command releases the forced chunks. If the script stops early, the chunks can stay loaded.

## Syntax

`bird.teleportTo(dimension, x, y, z, yaw, pitch)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `dimension` | `'minecraft:the_nether'` | Dimension to teleport to. |
| `x` | `2` | X coordinate. |
| `y` | `80` | Y coordinate. |
| `z` | `4` | Z coordinate. |
| `yaw` | `45` | Horizontal rotation in degrees. |
| `pitch` | `20` | Vertical rotation in degrees. |

`server.getEntityByUUID(uuid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `uuid` | `uuid` | Unique identifier of the entity to find. |

`bird.teleportTo(dimension, x, y, z, yaw, pitch)` moves the chicken after a 35-tick wait. Save its UUID first and use `server.getEntityByUUID(uuid)` afterward to find the destination entity.

## Example

```javascript
// Start the demonstration on login
PlayerEvents.loggedIn(event => {
	// Get the server for the UUID lookup
	const server = event.server
	// Keep the destination active during the transfer
	server.runCommandSilent('execute in minecraft:the_nether run forceload add -32 -32 47 47')
	// Allow time for the world to load
	// Ticks, callback.
	server.scheduleInTicks(35, () => {
		let bird = null
		// Keep a reference to the original chicken
		// Type, callback.
		server.getOverworld().spawnEntity('minecraft:chicken', mob => {
			bird = mob
			// X, y, z.
			mob.setPos(2, 70, 6)
			mob.noGravity = true
			mob.noAi = true
		})
		// Save the identity before moving the chicken
		const uuid = bird.uuid
		// Dimension, x, y, z, yaw, pitch.
		bird.teleportTo('minecraft:the_nether', 2, 80, 4, 45, 20)
		// Locate the current entity, even if its runtime ID changed
		const arrived = server.getEntityByUUID(uuid)
		if (arrived) {
			console.info(arrived.level === server.getLevel('minecraft:the_nether'))
			arrived.discard()
		}
		// Release the temporary test area
		server.runCommandSilent('execute in minecraft:the_nether run forceload remove -32 -32 47 47')
	})
})
```

## What it does

The destination must be ticking. In a test world with loaded chunks around Nether coordinates 2, 80, 4, the lookup found a new runtime ID with the original UUID. Reading coordinates from the old object can give the previous position.
