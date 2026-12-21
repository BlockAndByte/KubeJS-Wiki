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

`kubejs/server_scripts/ray-trace.js`

Use a disposable world. The example spawns a zombie and replaces blocks in its path near (0, 81, 4).

## Syntax

`z.rayTrace(distance)` includes water. Pass `false` second to look for the solid surface behind it.

## Example

```javascript
// Trace what an entity is looking at.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare the observer.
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
	// Test the short range.
	const short = z.rayTrace(1)
	// Check the nearer fluid.
	const wet = z.rayTrace(6)
	// Trace what an entity is looking at.
	const solid = z.rayTrace(6, false)
	var rejected = false
	try {
		z.rayTrace()
	} catch (e) {
		rejected = true
	}
	// Prepare a Forge test player.
	const player = Java.loadClass(
		'net.minecraftforge.common.util.FakePlayerFactory'
	).getMinecraft(l)

	// Use the default player range.
	const def = player.rayTrace()
	// Add an entity target.
	const other = l.createEntity('minecraft:zombie')
	// Trace what an entity is looking at.
	other.setPositionAndRotation(0.5, 80, 1.5, 0, 0)
	other.spawn()
	// Trace what an entity is looking at.
	const hit = z.rayTrace(6, false)
	console.info(
		'miss ' +
			[
				String(short.type).toLowerCase(),
				isNaN(short.hitX),
				isNaN(short.hitY),
				isNaN(short.hitZ)
			].join('/')
	)
	console.info(
		'fluid ' +
			[wet.block.id, solid.block.id, solid.hitZ, solid.distance].join('/')
	)
	console.info(
		'reach ' +
			[
				rejected && def.distance === player.reachDistance,
				def.fromEntity === player
			].join('/')
	)
	console.info(
		'entity ' +
			[String(hit.type).toLowerCase(), hit.entity === other].join('/')
	)
})
```

## What it does

With water in front of stone, `zombie.rayTrace(6)` hit the water. Calling `zombie.rayTrace(6, false)` ignored the water and hit stone at Z 4. The result's `distance` remained six, the requested range. A closer zombie became the target when added. A miss returned `NaN` for all three hit coordinates. On a Forge test player, both `rayTrace()` and `rayTrace(6)` hit the water. Passing `false` as the second argument hit the stone behind it. On the client, `Client.player.rayTrace()` reported the player’s reach. Both explicit distance forms reported the supplied range. Dropped items and item frames also accepted a distance alone or a distance and a fluid flag. Both reported the requested range. The Forge player’s `reachDistance` matched the registered entity reach value.

## Issues

> The no-argument call worked on a player but threw an exception on the zombie when the reach attribute was absent. Reading `reachDistance` on the zombie or a pig raised a NullPointerException. Both lacked the entity reach attribute. Supply an explicit range when tracing from a mob without that attribute.
