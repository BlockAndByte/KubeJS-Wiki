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

**Use an isolated world. This spawns three animals and kills all pigs inside the box, including existing ones.**

## Syntax

`l.getEntitiesWithin(box)`

Pass the bounding box built from minimum and maximum X, Y and Z coordinates.

## Example

```javascript
// Find entities inside a box.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Load the bounding box class.
	const AABB = Java.loadClass('net.minecraft.world.phys.AABB')
	function spawn(type, x) {
		// Create the requested entity before positioning it.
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
	// Select nearby pigs by predicate.
	const pigs = nearby['filter(java.util.function.Predicate)'](
		e => e.type === 'minecraft:pig'
	)
	// Select cows with a selector.
	const cows = nearby.filterSelector('@e[type=minecraft:cow]')
	// Prepare a list without entries.
	const empty = l.createEntityList([])
	// Copy the pigs before adding the cows.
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
