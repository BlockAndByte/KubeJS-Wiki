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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-statistics.js`

```javascript
// Read player statistics.
ServerEvents.loaded(event => {
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	const S = Java.loadClass('net.minecraft.stats.Stats')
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
		'CORE1201 time ' +
			[s.playTime, s.timeSinceDeath, s.timeSinceRest, s.timeCrouchTime].join('/') +
			' END'
	)
	console.info(
		'CORE1201 movement ' +
			[
				s.jumps,
				s.get(Utils.getStat(S.JUMP)),
				s.walkDistance,
				s.sprintDistance,
				s.swimDistance,
				s.crouchDistance
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 damage ' +
			[
				s.damageDealt,
				s.damageDealt_absorbed,
				s.damageDealt_resisted,
				s.damageTaken,
				s.damageBlocked_by_shield,
				s.damageAbsorbed,
				s.damageResisted
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 counts ' +
			[s.deaths, s.mobKills, s.animalsBred, s.playerKills, s.fishCaught].join('/') +
			' END'
	)
})
```

## What it does

On `player.stats`, use `playTime`, `timeSinceDeath`, `timeSinceRest` and `timeCrouchTime` for the time counters. Movement counters include `jumps`, `walkDistance`, `sprintDistance`, `swimDistance` and `crouchDistance`. The player also exposes `deaths`, `mobKills`, `animalsBred`, `playerKills` and `fishCaught`. Two PlayerStatsJS wrappers created with the same StatsCounter shared a jump count of seven. A separate counter and the player’s own counter both stayed at zero.
