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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/entity-coordinates.js`

```javascript
// Set individual entity coordinates.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const pig = l.createEntity('minecraft:pig')
	const z = l.createEntity('minecraft:zombie')
	pig.x = 1.5
	pig.y = 80
	pig.z = 2.5
	pig.spawn()
	// Pass the x, y and z coordinates.
	z.setPosition(2, 80, 2)
	z.spawn()
	const board = l.scoreboard
	const team = board.addPlayerTeam('sample')
	const prior = pig.teamId
	// Set individual entity coordinates.
	board.addPlayerToTeam(String(pig.uuid), team)
	const location = [pig.x, pig.y, pig.z]
	// Set individual entity coordinates.
	const mounted = z.startRiding(pig, true)
	const size = pig.passengers.size()
	z.stopRiding()
	console.info('CORE1201 pos ' + [location.join('/')].join('/') + ' END')
	console.info(
		'CORE1201 member ' +
			[
				prior === '',
				pig.teamId,
				pig.isOnScoreboardTeam('sample'),
				pig.isOnScoreboardTeam('other')
			].join('/') +
			' END'
	)
	console.info('CORE1201 ride ' + [mounted, size, pig.passengers.size()].join('/') + ' END')
	console.info(
		'CORE1201 types ' +
			[
				l.createEntity('minecraft:item_frame').isFrame(),
				l.createEntity('minecraft:bat').isAmbientCreature(),
				l.createEntity('minecraft:squid').isWaterCreature(),
				l.createEntity('minecraft:cod').isWaterCreature()
			].join('/') +
			' END'
	)
})
```

## What it does

Assigning `pig.x`, `pig.y` and `pig.z` separately before spawning preserved all three coordinates, including half-block positions. Setting X, Y and Z separately on an unspawned item and an unspawned frame moved both to the requested block coordinates.
