---
title: "Count passengers"
topic_id: core.server.passengers
kind: guide
folders:
  - server_scripts
examples:
  - core.server.passengers.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/passengers.js`

The script spawns two mobs and creates the scoreboard team `sample`. Use a world without an existing team of that name.

## Syntax

`pig.passengers.size()`

Counts riders. The example mounts a zombie and dismounts it again.

## Example

```javascript
// Count passengers.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare a mount.
	const pig = l.createEntity('minecraft:pig')
	// Create the rider.
	const z = l.createEntity('minecraft:zombie')
	pig.x = 1.5
	pig.y = 80
	pig.z = 2.5
	pig.spawn()
	// Move to the given X, Y and Z coordinates. Y sets the height.
	z.setPosition(2, 80, 2)
	z.spawn()
	// Access the scoreboard.
	const board = l.scoreboard
	// Register the sample team.
	const team = board.addPlayerTeam('sample')
	// Read the original membership.
	const prior = pig.teamId
	// Count passengers.
	board.addPlayerToTeam(String(pig.uuid), team)
	// Record the spawn position.
	const location = [pig.x, pig.y, pig.z]
	// Count passengers.
	const mounted = z.startRiding(pig, true)
	// Count riders before dismount.
	const size = pig.passengers.size()
	z.stopRiding()
	console.info('pos ' + [location.join('/')].join('/'))
	console.info(
		'member ' +
			[
				prior === '',
				pig.teamId,
				pig.isOnScoreboardTeam('sample'),
				pig.isOnScoreboardTeam('other')
			].join('/')
	)
	console.info('ride ' + [mounted, size, pig.passengers.size()].join('/'))
	console.info(
		'types ' +
			[
				l.createEntity('minecraft:item_frame').isFrame(),
				l.createEntity('minecraft:bat').isAmbientCreature(),
				l.createEntity('minecraft:squid').isWaterCreature(),
				l.createEntity('minecraft:cod').isWaterCreature()
			].join('/')
	)
})
```

## What it does

The pig's `passengers.size()` returned one while a zombie rode it and zero after the zombie dismounted.
