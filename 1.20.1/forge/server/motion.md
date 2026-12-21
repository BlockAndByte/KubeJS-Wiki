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

`kubejs/server_scripts/motion.js`

## Syntax

`pig.motionX` sets the X component of velocity. The Y and Z assignments are separate.

## Example

```javascript
// Set entity velocity.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare a pig.
	const pig = l.createEntity('minecraft:pig')
	// Create a comparison entity.
	const zombie = l.createEntity('minecraft:zombie')
	// Set entity velocity.
	const point = l.getBlock(3, 80, 4)
	// Set entity velocity.
	pig.setPositionAndRotation(0.5, 80.5, 0.5, 90, 15)
	pig.spawn()
	// Measure the distance.
	const dist = pig.getDistance(point.pos)
	// Compare the squared distance.
	const dist2 = pig.getDistanceSq(point.pos)
	// Read the initial facing.
	const dir = pig.facing
	pig.setPosition(point)
	// Read the block after moving.
	const location = pig.block
	// Set entity velocity.
	pig.setRotation(180, 0)
	// Check the new yaw.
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
		'types ' +
			[
				pig.isLiving(),
				pig.isPlayer(),
				pig.isAnimal(),
				pig.isMonster(),
				pig.isPeacefulCreature(),
				zombie.isUndead(),
				zombie.isMonster()
			].join('/')
	)
	console.info(
		// Set entity velocity.
		'distance ' + [dist, dist2, pig.getDistance(4, 81, 6)].join('/')
	)
	console.info(
		'position ' +
			[location.x, location.y, location.z, pig.x, pig.y, pig.z].join('/')
	)
	console.info('angle ' + [dir, rotation, pig.yaw, pig.pitch].join('/'))
	console.info(
		'motion ' + [pig.motionX, pig.motionY, pig.motionZ].join('/')
	)
	console.info(
		'invalid ' +
			[
				// Set entity velocity.
				reject('kubejs:missing', 0, 0),
				// Set entity velocity.
				reject('minecraft:overworld', 35000000, 0),
				// Set entity velocity.
				reject('minecraft:overworld', 0, NaN),
				pig.x
			].join('/')
	)
})
```

## What it does

The motion properties `motionX`, `motionY` and `motionZ` read back as 0.25, 0.5 and -0.25 after assignment. These were immediate readings before physics advanced. The same three velocity values were readable on an item and an item frame before spawning them. The player’s X, Y and Z motion values read back as 0.125, 0.25 and −0.5 on both sides within the same tick.
