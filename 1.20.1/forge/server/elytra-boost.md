---
title: "Boost a gliding player"
topic_id: core.server.elytra-boost
kind: guide
folders:
  - server_scripts
examples:
  - core.server.elytra-boost.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/elytra-boost.js`

```javascript
// Boost a gliding player.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Boost a gliding player.
	p.setPositionAndRotation(0, 80, 0, 0, 0)
	p.motionZ = 0
	p.boostElytraFlight()
	const ground = p.motionZ
	p.chestArmorItem = 'minecraft:elytra'
	p.startFallFlying()
	p.boostElytraFlight()
	const flying = p.isFallFlying()
	const boost = p.motionZ
	p.stopFallFlying()

	const a = l.createEntity('minecraft:pig')
	const b = l.createEntity('minecraft:pig')
	a.swing()
	b.swing('off_hand')
	console.info(
		'CORE1201 flight ' +
			[ground, flying, Math.round(boost * 100), p.isFallFlying()].join('/') +
			' END'
	)
	console.info(
		'CORE1201 swing ' +
			[a.swinging, b.swinging, a.swingingArm.name(), b.swingingArm.name()].join('/') +
			' END'
	)
	console.info(
		'CORE1201 status ' +
			[p.isMiningBlock(), p.isOp(), p.getInventory().isEmpty()].join('/') +
			' END'
	)
})
```

## What it does

With the player facing south at rest, `player.boostElytraFlight()` left forward motion at zero. During elytra flight the same call increased it to 0.85. The local player’s velocity also stayed the same when the player was not gliding.
