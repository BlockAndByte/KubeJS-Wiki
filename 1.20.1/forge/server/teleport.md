---
title: "Teleport within a dimension"
topic_id: core.server.teleport
kind: guide
folders:
  - server_scripts
examples:
  - core.server.teleport.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/teleport.js`

```javascript
// Teleport within a dimension.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const pig = l.createEntity('minecraft:pig')
	const zombie = l.createEntity('minecraft:zombie')
	// Teleport within a dimension.
	const point = l.getBlock(3, 80, 4)
	// Teleport within a dimension.
	pig.setPositionAndRotation(0.5, 80.5, 0.5, 90, 15)
	pig.spawn()
	const dist = pig.getDistance(point.pos)
	const dist2 = pig.getDistanceSq(point.pos)
	const dir = pig.facing
	pig.setPosition(point)
	const location = pig.block
	// Teleport within a dimension.
	pig.setRotation(180, 0)
	const rotation = pig.yaw
	// Teleport within a dimension.
	pig.teleportTo('minecraft:overworld', 1, 81, 2, 45, 20)
	pig.motionX = 0.25
	pig.motionY = 0.5
	pig.motionZ = -0.25
	function reject(id, x, yaw) {
		try {
			// Teleport within a dimension.
			pig.teleportTo(id, x, 8, 0, yaw, 0)
			return false
		} catch (err) {
			return true
		}
	}
	console.info(
		'CORE1201 types ' +
			[
				pig.isLiving(),
				pig.isPlayer(),
				pig.isAnimal(),
				pig.isMonster(),
				pig.isPeacefulCreature(),
				zombie.isUndead(),
				zombie.isMonster()
			].join('/') +
			' END'
	)
	console.info(
		// Teleport within a dimension.
		'CORE1201 distance ' + [dist, dist2, pig.getDistance(4, 81, 6)].join('/') + ' END'
	)
	console.info(
		'CORE1201 position ' +
			[location.x, location.y, location.z, pig.x, pig.y, pig.z].join('/') +
			' END'
	)
	console.info('CORE1201 angle ' + [dir, rotation, pig.yaw, pig.pitch].join('/') + ' END')
	console.info(
		'CORE1201 motion ' + [pig.motionX, pig.motionY, pig.motionZ].join('/') + ' END'
	)
	console.info(
		'CORE1201 invalid ' +
			[
				// Teleport within a dimension.
				reject('kubejs:missing', 0, 0),
				// Teleport within a dimension.
				reject('minecraft:overworld', 35000000, 0),
				// Teleport within a dimension.
				reject('minecraft:overworld', 0, NaN),
				pig.x
			].join('/') +
			' END'
	)
})
```

## What it does

The six arguments of `teleportTo` are the dimension ID, x, y, z, yaw and pitch. In the overworld the pig arrived at (1, 81, 2) with yaw 45 and pitch 20. A missing dimension, x of 35 million and NaN for yaw each raised an error. Within the Overworld, the item and frame moved from block coordinates (3, 95, 4) to (4, 96, 5) before spawning. A connected player teleported within the Overworld to (5.5, 80, 3.5) with yaw 75 and pitch 20. The server reported all five values immediately after the call. Run the six-argument teleport on the server. Calling it on the local client player raised a null-pointer exception in this build.
