---
title: "Trace what an entity is looking at"
topic_id: core.server.ray-trace
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ray-trace.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ray-trace.js`

```javascript
// Trace what an entity is looking at.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const z = l.createEntity('minecraft:zombie')
	// Trace what an entity is looking at.
	z.setPositionAndRotation(0.5, 80, 0.5, 0, 0)
	z.spawn()
	z.xo = 0.5
	z.yo = 80
	z.zo = 0.5
	// Trace what an entity is looking at.
	l.getBlock(0, 81, 4).set('minecraft:stone')
	// Trace what an entity is looking at.
	l.getBlock(0, 81, 2).set('minecraft:water')
	const short = z.rayTrace(1)
	const wet = z.rayTrace(6)
	// Trace what an entity is looking at.
	const solid = z.rayTrace(6, false)
	var rejected = false
	try {
		z.rayTrace()
	} catch (e) {
		rejected = true
	}
	const player = Java.loadClass(
		'net.minecraftforge.common.util.FakePlayerFactory'
	).getMinecraft(l)

	const def = player.rayTrace()
	const other = l.createEntity('minecraft:zombie')
	// Trace what an entity is looking at.
	other.setPositionAndRotation(0.5, 80, 1.5, 0, 0)
	other.spawn()
	// Trace what an entity is looking at.
	const hit = z.rayTrace(6, false)
	console.info(
		'CORE1201 miss ' +
			[
				String(short.type).toLowerCase(),
				isNaN(short.hitX),
				isNaN(short.hitY),
				isNaN(short.hitZ)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 fluid ' +
			[wet.block.id, solid.block.id, solid.hitZ, solid.distance].join('/') +
			' END'
	)
	console.info(
		'CORE1201 reach ' +
			[
				rejected && def.distance === player.reachDistance,
				def.fromEntity === player
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 entity ' +
			[String(hit.type).toLowerCase(), hit.entity === other].join('/') +
			' END'
	)
})
```

## What it does

With water in front of stone, `zombie.rayTrace(6)` hit the water. Calling `zombie.rayTrace(6, false)` ignored the water and hit stone at Z 4. The result's `distance` remained six, the requested range. A closer zombie became the target when added. A miss returned `NaN` for all three hit coordinates. On a Forge test player, both `rayTrace()` and `rayTrace(6)` hit the water. Passing `false` as the second argument hit the stone behind it. On the client, `Client.player.rayTrace()` reported the player’s reach. Both explicit distance forms reported the supplied range. Dropped items and item frames also accepted a distance alone or a distance and a fluid flag. Both reported the requested range. The Forge player’s `reachDistance` matched the registered entity reach value.

## Issues

The no-argument call worked on a player but threw an exception on the zombie when the reach attribute was absent. Reading `reachDistance` on the zombie or a pig raised a NullPointerException. Both lacked the entity reach attribute. Supply an explicit range when tracing from a mob without that attribute.
