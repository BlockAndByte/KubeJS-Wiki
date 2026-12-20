---
title: "Measure entity distance"
topic_id: core.server.distance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.distance.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/distance.js`

```javascript
// Measure entity distance.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const pig = l.createEntity('minecraft:pig')
	const zombie = l.createEntity('minecraft:zombie')
	// Measure entity distance.
	const point = l.getBlock(3, 80, 4)
	// Measure entity distance.
	pig.setPositionAndRotation(0.5, 80.5, 0.5, 90, 15)
	pig.spawn()
	const dist = pig.getDistance(point.pos)
	const dist2 = pig.getDistanceSq(point.pos)
	const dir = pig.facing
	pig.setPosition(point)
	const location = pig.block
	// Measure entity distance.
	pig.setRotation(180, 0)
	const rotation = pig.yaw
	// Measure entity distance.
	pig.teleportTo('minecraft:overworld', 1, 81, 2, 45, 20)
	pig.motionX = 0.25
	pig.motionY = 0.5
	pig.motionZ = -0.25
	function reject(id, x, yaw) {
		try {
			// Measure entity distance.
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
		// Measure entity distance.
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
				// Measure entity distance.
				reject('kubejs:missing', 0, 0),
				// Measure entity distance.
				reject('minecraft:overworld', 35000000, 0),
				// Measure entity distance.
				reject('minecraft:overworld', 0, NaN),
				pig.x
			].join('/') +
			' END'
	)
})
```

## What it does

A pig at (0.5, 80.5, 0.5) measured five blocks to the center of the block at (3, 80, 4). The squared distance was 25. The coordinate overload also returned five for a displacement of three and four blocks. The Forge test player measured five blocks to the target using either its block position or the three coordinates of its center. In a separate client script, `Client.player.getDistance` also measured the same distance to a block position and to its center coordinates. For an item and an item frame, both forms measured from the actual entity position to the center of the target block. The squared distance uses the entity position and the center of the target block. For a dropped item and a pig the X and Z differences were 3 and 4, giving 25. The frame’s position made the Z difference 4.46875 and the squared distance 28.9697265625. On both sides the current block matched the player’s block position. The measured squared distance to that block’s center was below one. The player at (0.5, 100.5, 0.5) measured a squared distance of 25 to the center of block (3, 100, 4).
