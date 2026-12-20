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

`kubejs/server_scripts/entities-in-box.js`

```javascript
// Find entities inside a box.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const AABB = Java.loadClass('net.minecraft.world.phys.AABB')
	function spawn(type, x) {
		const e = l.createEntity('minecraft:' + type)
		// Move to the given X, Y and Z coordinates. Y sets the height.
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
		'found ' +
			[
				nearby.size(),
				nearby.contains(outside),
				pigs.size(),
				pigs.first === pig,
				cows.size(),
				cows.first === cow
			].join('/')
	)
	console.info(
		'copy ' +
			[empty.first == null, copy.size(), copy.contains(pig), copy.contains(cow)].join(
				'/'
			)
	)
	console.info(
		'kill ' +
			[pig.isAlive(), cow.isAlive(), outside.isAlive()].join('/')
	)
})
```

## What it does

Calling `level.getEntitiesWithin(box)` returned the nearby cow and pig while excluding a pig beyond the maximum X coordinate. An empty entity list returned null for `first`. The local player appeared in the player list, the entity list and the query using the player’s bounding box on both sides.
