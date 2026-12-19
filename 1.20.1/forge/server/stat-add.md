---
title: "Increase a player statistic"
topic_id: core.server.stat-add
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-add.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/stat-add.js`

```javascript
// Increase a player statistic.
ServerEvents.loaded(event => {
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	const S = Java.loadClass('net.minecraft.stats.Stats')
	const s = p.stats
	// Increase a player statistic.
	s.set(Utils.getStat(S.PLAY_TIME), 1)
	// Increase a player statistic.
	s.set(Utils.getStat(S.TIME_SINCE_DEATH), 2)
	// Increase a player statistic.
	s.set(Utils.getStat(S.TIME_SINCE_REST), 3)
	// Increase a player statistic.
	s.set(Utils.getStat(S.CROUCH_TIME), 4)
	// Increase a player statistic.
	s.set(Utils.getStat(S.JUMP), 5)
	// Increase a player statistic.
	s.set(Utils.getStat(S.WALK_ONE_CM), 6)
	// Increase a player statistic.
	s.set(Utils.getStat(S.SPRINT_ONE_CM), 7)
	// Increase a player statistic.
	s.set(Utils.getStat(S.SWIM_ONE_CM), 8)
	// Increase a player statistic.
	s.set(Utils.getStat(S.CROUCH_ONE_CM), 9)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_DEALT), 10)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_DEALT_ABSORBED), 11)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_DEALT_RESISTED), 12)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_TAKEN), 13)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_BLOCKED_BY_SHIELD), 14)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_ABSORBED), 15)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DAMAGE_RESISTED), 16)
	// Increase a player statistic.
	s.set(Utils.getStat(S.DEATHS), 17)
	// Increase a player statistic.
	s.set(Utils.getStat(S.MOB_KILLS), 18)
	// Increase a player statistic.
	s.set(Utils.getStat(S.ANIMALS_BRED), 19)
	// Increase a player statistic.
	s.set(Utils.getStat(S.PLAYER_KILLS), 20)
	// Increase a player statistic.
	s.set(Utils.getStat(S.FISH_CAUGHT), 21)
	// Increase a player statistic.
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

Given a registered jump statistic named `jump`, calling `player.stats.set(jump, 5)` followed by `player.stats.add(jump, 8)` yielded 13 through both `player.stats.get(jump)` and `player.stats.jumps`.
