---
title: "Find entities inside a box"
topic_id: core.server.entities-in-box
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entities-in-box.example1
---

> Use an isolated test world. This can kill entities.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/entities-in-box.js`

```javascript
// Find entities inside a box.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const AABB = Java.loadClass('net.minecraft.world.phys.AABB')
	function spawn(type, x) {
		const e = l.createEntity('minecraft:' + type)
		// Pass the x, y and z coordinates.
		e.setPosition(x, 80, 1)
		e.spawn()
		return e
	}
	// Find entities inside a box.
	const pig = spawn('pig', 1)
	// Find entities inside a box.
	const cow = spawn('cow', 2)
	// Find entities inside a box.
	const outside = spawn('pig', 6)
	// Find entities inside a box.
	const nearby = l.getEntitiesWithin(new AABB(0, 79, 0, 4, 83, 4))
	const pigs = nearby['filter(java.util.function.Predicate)'](
		e => e.type === 'minecraft:pig'
	)
	const cows = nearby.filterSelector('@e[type=minecraft:cow]')
	const empty = l.createEntityList([])
	const copy = l.createEntityList(pigs)
	copy.addAllIterable(cows)
	pigs.kill()
	console.info(
		'CORE1201 found ' +
			[
				nearby.size(),
				nearby.contains(outside),
				pigs.size(),
				pigs.first === pig,
				cows.size(),
				cows.first === cow
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 copy ' +
			[empty.first == null, copy.size(), copy.contains(pig), copy.contains(cow)].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 kill ' +
			[pig.isAlive(), cow.isAlive(), outside.isAlive()].join('/') +
			' END'
	)
})
```

## What it does

Calling `level.getEntitiesWithin(box)` returned the nearby cow and pig while excluding a pig beyond the maximum X coordinate. An empty entity list returned null for `first`. The local player appeared in the player list, the entity list and the query using the player’s bounding box on both sides.
