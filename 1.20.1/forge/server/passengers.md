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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/passengers.js`

```javascript
// Count passengers.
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
	// Count passengers.
	board.addPlayerToTeam(String(pig.uuid), team)
	const location = [pig.x, pig.y, pig.z]
	// Count passengers.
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

The pig's `passengers.size()` returned one while a zombie rode it and zero after the zombie dismounted.
