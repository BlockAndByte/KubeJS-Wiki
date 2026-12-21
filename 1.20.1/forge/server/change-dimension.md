---
title: "Move a mob to another dimension"
topic_id: core.server.change-dimension
kind: guide
folders:
  - server_scripts
examples:
  - core.server.change-dimension.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

`kubejs/server_scripts/change-dimension.js`

The script force-loads the Nether destination. In a fresh test world, remove the script after testing and run `/execute in minecraft:the_nether run forceload remove 0 0`.

## Syntax

`pig.teleportTo(dimension, x, y, z, yaw, pitch)` transfers the pig. Find it by UUID in the destination before attempting the return trip.

## Example

```javascript
// Move a mob to another dimension.
let ticks = 0
// Wait for the destination chunk.
ServerEvents.tick(event => {
	ticks++
	if (ticks === 2)
		event.server.runCommandSilent('execute in minecraft:the_nether run forceload add 0 0')
	if (ticks !== 60) return
	// Read the server.
	const s = event.server
	// Get the starting level.
	const l = s.overworld()
	// Find the Nether.
	const n = s.getLevel('minecraft:the_nether')
	// Move a mob to another dimension.
	n.getChunk(0, 0)
	// Prepare a test pig.
	const pig = l.createEntity('minecraft:pig')
	// Move to the given X, Y and Z coordinates. Y sets the height.
	pig.setPosition(0, 80, 0)
	// Store the integer under the specified key.
	pig.persistentData.putInt('marker', 13)
	pig.spawn()
	// Keep its UUID for both lookups.
	const uuid = String(pig.uuid)
	// Load the search box type.
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	function find(world) {
		// Move a mob to another dimension.
		const list = world.getEntitiesWithin(new Box(-2, 78, -2, 8, 84, 8))
		return list['filter(java.util.function.Predicate)'](e => String(e.uuid) === uuid)
			.first
	}
	// Move a mob to another dimension.
	pig.teleportTo('minecraft:the_nether', 5.5, 80, 3.5, 75, 20)
	console.info(
		'transfer debug ' +
			[
				pig.isRemoved(),
				n.entities.size(),
				// Move a mob to another dimension.
				n.getEntitiesWithin(new Box(-5, 65, -5, 15, 95, 15)).size(),
				uuid
			].join('/')
	)
	// Find the pig after transfer.
	const dest = find(n)
	// Record the destination checks.
	const arrived = [
		pig.isRemoved(),
		find(l) == null,
		dest !== pig,
		String(dest.level.dimension),
		dest.persistentData.getInt('marker')
	]
	// Read position and rotation.
	const coords = [dest.x, dest.y, dest.z, dest.yaw, dest.pitch]
	// Move a mob to another dimension.
	dest.setPosition(l.getBlock(2, 80, 4))
	// Look up the returning pig.
	const returned = find(l)
	console.info('transfer ' + [arrived.join('/')].join('/'))
	console.info('coords ' + [coords.join('/')].join('/'))
	console.info(
		'back ' +
			[
				returned.x,
				returned.y,
				returned.z,
				returned.yaw,
				returned.pitch,
				returned.persistentData.getInt('marker')
			].join('/')
	)
})
```

## What it does

With the destination chunk loaded, `pig.teleportTo('minecraft:the_nether', 5.5, 80, 3.5, 75, 20)` moved the pig to those coordinates with yaw 75 and pitch 20. The old entity object was removed. Find the new entity by UUID before using it. Passing an Overworld block to `setPosition` moved the pig back and preserved the angles and persistent data. In the Overworld, the dimension ID, level name and display name all read minecraft:overworld on both sides. The `side` property distinguished client from server.
