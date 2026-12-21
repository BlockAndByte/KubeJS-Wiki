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

`kubejs/server_scripts/elytra-boost.js`

## Syntax

`p.boostElytraFlight()` is tested before and during flight. The server reads motion directly.

## Example

```javascript
// Boost a gliding player.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare a Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Boost a gliding player.
	p.setPositionAndRotation(0, 80, 0, 0, 0)
	p.motionZ = 0
	p.boostElytraFlight()
	// Read motion before flight.
	const ground = p.motionZ
	p.chestArmorItem = 'minecraft:elytra'
	p.startFallFlying()
	p.boostElytraFlight()
	// Confirm flight mode.
	const flying = p.isFallFlying()
	// Record the boosted speed.
	const boost = p.motionZ
	p.stopFallFlying()

	// Prepare a main-hand example.
	const a = l.createEntity('minecraft:pig')
	// Compare the offhand swing.
	const b = l.createEntity('minecraft:pig')
	a.swing()
	b.swing('off_hand')
	console.info(
		'flight ' +
			[ground, flying, Math.round(boost * 100), p.isFallFlying()].join('/')
	)
	console.info(
		'swing ' +
			[a.swinging, b.swinging, a.swingingArm.name(), b.swingingArm.name()].join('/')
	)
	console.info(
		'status ' +
			[p.isMiningBlock(), p.isOp(), p.getInventory().isEmpty()].join('/')
	)
})
```

## What it does

With the player facing south at rest, `player.boostElytraFlight()` left forward motion at zero. During elytra flight the same call increased it to 0.85. The local player’s velocity also stayed the same when the player was not gliding.
