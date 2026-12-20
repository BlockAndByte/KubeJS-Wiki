---
title: "Check entity categories"
topic_id: core.server.mob-categories
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mob-categories.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/mob-categories.js`

```javascript
// Check entity categories.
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
	// Check entity categories.
	board.addPlayerToTeam(String(pig.uuid), team)
	const location = [pig.x, pig.y, pig.z]
	// Check entity categories.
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

An item frame passed `isFrame()` and a bat passed `isAmbientCreature()`. A squid passed `isWaterCreature()` while a cod did not. Use that check for the specific spawn category, rather than every aquatic mob. `isAnimal()` checks whether Minecraft marks the entity category as persistent. A pig, dropped item, item frame and Forge test player all returned true. A zombie returned false. Use `isLiving()` to exclude items and frames, and `isPlayer()` to distinguish players. For a specific species, compare the entity type ID. `isUndead()` returned true for a zombie and false for a pig. The local player counted as living and peaceful on both sides. `isAnimal()` also returned true for the player, so use `isPlayer()` when you need to distinguish players.
