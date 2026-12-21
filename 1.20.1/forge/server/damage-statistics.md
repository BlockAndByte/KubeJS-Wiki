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

`kubejs/server_scripts/damage-statistics.js`

## Syntax

`p.stats` exposes separate damage counters. The example reads the Forge test player’s values.

## Example

```javascript
// Read damage counters.
ServerEvents.loaded(event => {
	// Get a Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	// Load vanilla statistics.
	const S = Java.loadClass('net.minecraft.stats.Stats')
	// Access the player counters.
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

The tested properties on `player.stats` are `damageDealt`, `damageDealt_absorbed`, `damageDealt_resisted`, `damageTaken`, `damageBlocked_by_shield`, `damageAbsorbed` and `damageResisted`. Each returned its own stored value.
