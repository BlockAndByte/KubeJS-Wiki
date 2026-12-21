---
title: Filter entities by distance
topic_id: core.server.guide-collections-group-distant
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-distant.example
section: Server scripts
related:
  - core.server.guide-collections-group-copy
  - core.server.guide-collections-group-type
  - core.server.guide-collections-group-include
  - core.server.guide-collections-group-first
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The sample entities stay outside the world. The sample entities stay outside the world. The sample entities stay outside the world.

## Syntax

Use `filterDistance(x, y, z, radius)` for coordinates or `filterDistance(position, radius)` for a block position.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// X, y, z.
	const point = event.server.overworld().getBlock(0, 0, 0)
	// Create the entity used by this example.
	const chicken = point.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = point.createEntity('minecraft:cow')
	// Load the EntityArrayList Java class.
	const List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Prepare a list for the test entities.
	const group = new List(2)
	group.add(chicken)
	group.add(cow)
	console.info(
		'Filter entities by distance (group distant) = ' +
			// X, y, z, distance.
			group.filterDistance(20, 20, 20, 2).size()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// X, y, z.
	const point = event.server.overworld().getBlock(0, 0, 0)
	// Create the entity used by this example.
	const chicken = point.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = point.createEntity('minecraft:cow')
	// Load the EntityArrayList Java class.
	const List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Prepare a list for the test entities.
	const group = new List(2)
	group.add(chicken)
	group.add(cow)
	console.info(
		'Filter entities by distance (group near) = ' +
			// Pos, distance.
			group.filterDistance(BlockPos.ZERO, 2).size()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// X, y, z.
	const point = event.server.overworld().getBlock(0, 0, 0)
	// Create the entity used by this example.
	const chicken = point.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = point.createEntity('minecraft:cow')
	// Load the EntityArrayList Java class.
	const List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Prepare a list for the test entities.
	const group = new List(2)
	group.add(chicken)
	group.add(cow)
	// X, y, z.
	cow.setPos(8, 0, 0)
	console.info(
		// X, y, z, distance.
		'Filter entities by distance (group radius) = ' + group.filterDistance(0, 0, 0, 2).size()
	)
})
```

## What it does

The distant search finds zero entities. Searching near the origin finds both. Moving the cow eight blocks away leaves one nearby entity.
