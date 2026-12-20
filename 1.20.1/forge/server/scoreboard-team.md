---
title: "Check a mob's scoreboard team"
topic_id: core.server.scoreboard-team
kind: guide
folders:
  - server_scripts
examples:
  - core.server.scoreboard-team.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/scoreboard-team.js`

```javascript
// Check a mob's scoreboard team.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const pig = l.createEntity('minecraft:pig')
	const z = l.createEntity('minecraft:zombie')
	pig.x = 1.5
	pig.y = 80
	pig.z = 2.5
	pig.spawn()
	// Move to the given X, Y and Z coordinates. Y sets the height.
	z.setPosition(2, 80, 2)
	z.spawn()
	const board = l.scoreboard
	const team = board.addPlayerTeam('sample')
	const prior = pig.teamId
	// Check a mob's scoreboard team.
	board.addPlayerToTeam(String(pig.uuid), team)
	const location = [pig.x, pig.y, pig.z]
	// Check a mob's scoreboard team.
	const mounted = z.startRiding(pig, true)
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

The pig's `teamId` was initially an empty string. After adding `String(pig.uuid)` to the sample team, `pig.isOnScoreboardTeam('sample')` returned true while a different team name returned false. An item, an item frame and a pig each matched their assigned team and rejected a different team. All three had no passengers.
