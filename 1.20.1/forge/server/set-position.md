---
title: "Move an entity to a block"
topic_id: core.server.set-position
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-position.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/set-position.js`

```javascript
// Move an entity to a block.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const pig = l.createEntity('minecraft:pig')
	const zombie = l.createEntity('minecraft:zombie')
	// Move an entity to a block.
	const point = l.getBlock(3, 80, 4)
	// Move an entity to a block.
	pig.setPositionAndRotation(0.5, 80.5, 0.5, 90, 15)
	pig.spawn()
	const dist = pig.getDistance(point.pos)
	const dist2 = pig.getDistanceSq(point.pos)
	const dir = pig.facing
	pig.setPosition(point)
	const location = pig.block
	// Move an entity to a block.
	pig.setRotation(180, 0)
	const rotation = pig.yaw
	// Move an entity to a block.
	pig.teleportTo('minecraft:overworld', 1, 81, 2, 45, 20)
	pig.motionX = 0.25
	pig.motionY = 0.5
	pig.motionZ = -0.25
	function reject(id, x, yaw) {
		try {
			// Move an entity to a block.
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
		// Move an entity to a block.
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
				// Move an entity to a block.
				reject('kubejs:missing', 0, 0),
				// Move an entity to a block.
				reject('minecraft:overworld', 35000000, 0),
				// Move an entity to a block.
				reject('minecraft:overworld', 0, NaN),
				pig.x
			].join('/') +
			' END'
	)
})
```

## What it does

Passing a block at (3, 80, 4) to `pig.setPosition` placed the pig at those coordinates. The three-number form also worked in the spawn check. The Forge test player accepted fractional coordinates. Passing a block at (3, 100, 4) then placed the player at exactly (3, 100, 4). A dropped item moved to (3, 110, 4) when given that block. An item frame on the same block ended up at (3.5, 110.5, 4.03125) in the tested orientation. The client player accepted a small local coordinate change and returned to its original coordinates. The block form failed on the client where the server reference was absent. Use the server script for a block destination. Assigning player coordinates of 3.5, 102 and 2.5 placed the feet in the block at X 3 and Z 2 on both sides.
