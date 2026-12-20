---
title: "Swing an entity's arm"
topic_id: core.server.swing-arm
kind: guide
folders:
  - server_scripts
examples:
  - core.server.swing-arm.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/swing-arm.js`

```javascript
// Swing an entity's arm.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Swing an entity's arm.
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

Calling `entity.swing()` selected the main hand. Calling `entity.swing('off_hand')` selected the off hand. Both pigs entered the swinging state. On the local client player, the no-argument form selected the main hand and passing `off_hand` selected the offhand. The same two calls selected the expected hands on a connected server player.
