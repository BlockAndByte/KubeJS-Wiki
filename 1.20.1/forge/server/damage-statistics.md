---
title: "Read damage counters"
topic_id: core.server.damage-statistics
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-statistics.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/damage-statistics.js`

```javascript
// Read damage counters.
ServerEvents.loaded(event => {
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	const S = Java.loadClass('net.minecraft.stats.Stats')
	const s = p.stats
	// Read damage counters.
	s.set(Utils.getStat(S.PLAY_TIME), 1)
	// Read damage counters.
	s.set(Utils.getStat(S.TIME_SINCE_DEATH), 2)
	// Read damage counters.
	s.set(Utils.getStat(S.TIME_SINCE_REST), 3)
	// Read damage counters.
	s.set(Utils.getStat(S.CROUCH_TIME), 4)
	// Read damage counters.
	s.set(Utils.getStat(S.JUMP), 5)
	// Read damage counters.
	s.set(Utils.getStat(S.WALK_ONE_CM), 6)
	// Read damage counters.
	s.set(Utils.getStat(S.SPRINT_ONE_CM), 7)
	// Read damage counters.
	s.set(Utils.getStat(S.SWIM_ONE_CM), 8)
	// Read damage counters.
	s.set(Utils.getStat(S.CROUCH_ONE_CM), 9)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_DEALT), 10)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_DEALT_ABSORBED), 11)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_DEALT_RESISTED), 12)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_TAKEN), 13)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_BLOCKED_BY_SHIELD), 14)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_ABSORBED), 15)
	// Read damage counters.
	s.set(Utils.getStat(S.DAMAGE_RESISTED), 16)
	// Read damage counters.
	s.set(Utils.getStat(S.DEATHS), 17)
	// Read damage counters.
	s.set(Utils.getStat(S.MOB_KILLS), 18)
	// Read damage counters.
	s.set(Utils.getStat(S.ANIMALS_BRED), 19)
	// Read damage counters.
	s.set(Utils.getStat(S.PLAYER_KILLS), 20)
	// Read damage counters.
	s.set(Utils.getStat(S.FISH_CAUGHT), 21)
	// Read damage counters.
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

The tested properties on `player.stats` are `damageDealt`, `damageDealt_absorbed`, `damageDealt_resisted`, `damageTaken`, `damageBlocked_by_shield`, `damageAbsorbed` and `damageResisted`. Each returned its own stored value.
