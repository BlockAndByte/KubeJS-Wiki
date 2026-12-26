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

`kubejs/server_scripts/mob-categories.js`

Use a fresh test world. This script creates a team named `sample` and spawns a pig and a zombie.

## Syntax

`l.createEntity(entityType).isWaterCreature()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:squid'` | Entity type to create. |

Read the last two entries in `types` for the squid and cod.

## Example

```javascript
// Check entity categories.
ServerEvents.loaded(event => {
	// Access the Overworld.
	const l = event.server.overworld()
	// Create the mount.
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
	// Read the level scoreboard.
	const board = l.scoreboard
	// Register the sample team.
	const team = board.addPlayerTeam('sample')
	// Read the original team ID.
	const prior = pig.teamId
	// Check entity categories.
	board.addPlayerToTeam(String(pig.uuid), team)
	// Record the pig coordinates.
	const location = [pig.x, pig.y, pig.z]
	// Check entity categories.
	const mounted = z.startRiding(pig, true)
	// Count the passengers before dismounting.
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

An item frame passed `isFrame()` and a bat passed `isAmbientCreature()`. A squid passed `isWaterCreature()` while a cod did not. Use that check for the specific spawn category, rather than every aquatic mob. `isAnimal()` checks whether Minecraft marks the entity category as persistent. A pig, dropped item, item frame and Forge test player all returned true. A zombie returned false. Use `isLiving()` to exclude items and frames, and `isPlayer()` to distinguish players. For a specific species, compare the entity type ID. `isUndead()` returned true for a zombie and false for a pig. The local player counted as living and peaceful on both sides. `isAnimal()` also returned true for the player, so use `isPlayer()` when you need to distinguish players.
