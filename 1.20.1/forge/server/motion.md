---
title: "Set entity velocity"
topic_id: core.server.motion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.motion.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/motion.js`

```javascript
// Set entity velocity.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const pig = l.createEntity('minecraft:pig')
	const zombie = l.createEntity('minecraft:zombie')
	// Set entity velocity.
	const point = l.getBlock(3, 80, 4)
	// Set entity velocity.
	pig.setPositionAndRotation(0.5, 80.5, 0.5, 90, 15)
	pig.spawn()
	const dist = pig.getDistance(point.pos)
	const dist2 = pig.getDistanceSq(point.pos)
	const dir = pig.facing
	pig.setPosition(point)
	const location = pig.block
	// Set entity velocity.
	pig.setRotation(180, 0)
	const rotation = pig.yaw
	// Set entity velocity.
	pig.teleportTo('minecraft:overworld', 1, 81, 2, 45, 20)
	pig.motionX = 0.25
	pig.motionY = 0.5
	pig.motionZ = -0.25
	function reject(id, x, yaw) {
		try {
			// Set entity velocity.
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
		// Set entity velocity.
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
				// Set entity velocity.
				reject('kubejs:missing', 0, 0),
				// Set entity velocity.
				reject('minecraft:overworld', 35000000, 0),
				// Set entity velocity.
				reject('minecraft:overworld', 0, NaN),
				pig.x
			].join('/') +
			' END'
	)
})
```

## What it does

The motion properties `motionX`, `motionY` and `motionZ` read back as 0.25, 0.5 and -0.25 after assignment. These were immediate readings before physics advanced. The same three velocity values were readable on an item and an item frame before spawning them. The player’s X, Y and Z motion values read back as 0.125, 0.25 and −0.5 on both sides within the same tick.
