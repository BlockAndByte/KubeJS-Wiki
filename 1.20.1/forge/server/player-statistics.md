---
title: "Read player statistics"
topic_id: core.server.player-statistics
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-statistics.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/player-statistics.js`

## Syntax

`p.stats` exposes time and movement counters for the test player.

## Example

```javascript
// Read player statistics.
ServerEvents.loaded(event => {
	// Get a Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	// Load vanilla statistics.
	const S = Java.loadClass('net.minecraft.stats.Stats')
	// Access the player counters.
	const s = p.stats
	// Read player statistics.
	s.set(Utils.getStat(S.PLAY_TIME), 1)
	// Read player statistics.
	s.set(Utils.getStat(S.TIME_SINCE_DEATH), 2)
	// Read player statistics.
	s.set(Utils.getStat(S.TIME_SINCE_REST), 3)
	// Read player statistics.
	s.set(Utils.getStat(S.CROUCH_TIME), 4)
	// Read player statistics.
	s.set(Utils.getStat(S.JUMP), 5)
	// Read player statistics.
	s.set(Utils.getStat(S.WALK_ONE_CM), 6)
	// Read player statistics.
	s.set(Utils.getStat(S.SPRINT_ONE_CM), 7)
	// Read player statistics.
	s.set(Utils.getStat(S.SWIM_ONE_CM), 8)
	// Read player statistics.
	s.set(Utils.getStat(S.CROUCH_ONE_CM), 9)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_DEALT), 10)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_DEALT_ABSORBED), 11)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_DEALT_RESISTED), 12)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_TAKEN), 13)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_BLOCKED_BY_SHIELD), 14)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_ABSORBED), 15)
	// Read player statistics.
	s.set(Utils.getStat(S.DAMAGE_RESISTED), 16)
	// Read player statistics.
	s.set(Utils.getStat(S.DEATHS), 17)
	// Read player statistics.
	s.set(Utils.getStat(S.MOB_KILLS), 18)
	// Read player statistics.
	s.set(Utils.getStat(S.ANIMALS_BRED), 19)
	// Read player statistics.
	s.set(Utils.getStat(S.PLAYER_KILLS), 20)
	// Read player statistics.
	s.set(Utils.getStat(S.FISH_CAUGHT), 21)
	// Read player statistics.
	s.add(Utils.getStat(S.JUMP), 8)

	console.info(
		'time ' +
			[s.playTime, s.timeSinceDeath, s.timeSinceRest, s.timeCrouchTime].join('/')
	)
	console.info(
		'movement ' +
			[
				s.jumps,
				s.get(Utils.getStat(S.JUMP)),
				s.walkDistance,
				s.sprintDistance,
				s.swimDistance,
				s.crouchDistance
			].join('/')
	)
	console.info(
		'damage ' +
			[
				s.damageDealt,
				s.damageDealt_absorbed,
				s.damageDealt_resisted,
				s.damageTaken,
				s.damageBlocked_by_shield,
				s.damageAbsorbed,
				s.damageResisted
			].join('/')
	)
	console.info(
		'counts ' +
			[s.deaths, s.mobKills, s.animalsBred, s.playerKills, s.fishCaught].join('/')
	)
})
```

## What it does

On `player.stats`, use `playTime`, `timeSinceDeath`, `timeSinceRest` and `timeCrouchTime` for the time counters. Movement counters include `jumps`, `walkDistance`, `sprintDistance`, `swimDistance` and `crouchDistance`. The player also exposes `deaths`, `mobKills`, `animalsBred`, `playerKills` and `fishCaught`. Two PlayerStatsJS wrappers created with the same StatsCounter shared a jump count of seven. A separate counter and the player’s own counter both stayed at zero.
