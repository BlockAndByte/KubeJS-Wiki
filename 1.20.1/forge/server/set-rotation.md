---
title: "Rotate an entity"
topic_id: core.server.set-rotation
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-rotation.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/set-rotation.js`

## Syntax

`pig.setRotation(yaw, pitch)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `yaw` | `180` | Horizontal rotation in degrees. |
| `pitch` | `0` | Vertical rotation in degrees. |

`pig.setRotation(yaw, pitch)` sets horizontal rotation first and vertical rotation second.

## Example

```javascript
// Rotate an entity.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare a pig.
	const pig = l.createEntity('minecraft:pig')
	// Create a comparison entity.
	const zombie = l.createEntity('minecraft:zombie')
	// Rotate an entity.
	const point = l.getBlock(3, 80, 4)
	// Rotate an entity.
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
	// Rotate an entity.
	pig.setRotation(180, 0)
	// Check the new yaw.
	const rotation = pig.yaw
	// Rotate an entity.
	pig.teleportTo('minecraft:overworld', 1, 81, 2, 45, 20)
	pig.motionX = 0.25
	pig.motionY = 0.5
	pig.motionZ = -0.25
	function reject(id, x, yaw) {
		try {
			// Rotate an entity.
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
		// Rotate an entity.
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
				// Rotate an entity.
				reject('kubejs:missing', 0, 0),
				// Rotate an entity.
				reject('minecraft:overworld', 35000000, 0),
				// Rotate an entity.
				reject('minecraft:overworld', 0, NaN),
				pig.x
			].join('/')
	)
})
```

## What it does

Read the resulting rotation through `yaw` and `pitch`. A yaw of 90 faced west. Calling `setRotation(180, 0)` changed the yaw to 180. With an unspawned item, yaw 90 and −90 gave west and east. An unspawned item frame reported south at both yaw values even though the yaw changed. Pitch 60 gave down and −60 gave up on both entities. Setting the player’s yaw to 90 gave west. A second rotation set the yaw to 180 and pitch to zero.
