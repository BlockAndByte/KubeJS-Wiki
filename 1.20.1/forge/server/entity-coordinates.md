---
title: "Set individual entity coordinates"
topic_id: core.server.entity-coordinates
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-coordinates.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/entity-coordinates.js`

The script spawns two mobs and creates the scoreboard team `sample`. Use a world without an existing team of that name.

## Syntax

`pig.x` sets one coordinate. Assign Y and Z separately before spawning the pig.

## Example

```javascript
// Set individual entity coordinates.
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
	// Set individual entity coordinates.
	board.addPlayerToTeam(String(pig.uuid), team)
	// Record the spawn position.
	const location = [pig.x, pig.y, pig.z]
	// Set individual entity coordinates.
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

Assigning `pig.x`, `pig.y` and `pig.z` separately before spawning preserved all three coordinates, including half-block positions. Setting X, Y and Z separately on an unspawned item and an unspawned frame moved both to the requested block coordinates.
