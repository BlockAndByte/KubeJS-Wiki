---
title: "Find a neighboring block"
topic_id: core.server.offset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.offset.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/offset.js`

## Syntax

`block.offset(direction, distance)` moves along one direction. The three-number form takes X, Y and Z offsets.

## Example

```javascript
// Find a neighboring block.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const level = event.server.overworld()
	// Find a neighboring block.
	const b = level.getBlock(2, 80, 3)
	// Find a neighboring block.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Get a second wrapper for the position.
	const copy = level.getBlock(b.pos)
	// Find a neighboring block.
	const pair = b.offset('east', 2)
	// Find a neighboring block.
	const other = b.offset(1, 2, 3)
	// Read the ID before replacement.
	const prior = copy.id
	// Find a neighboring block.
	b.set('minecraft:birch_log', { axis: 'z' }, 3)
	// Read the cached ID before clearing.
	const cached = copy.id
	copy.clearCache()
	console.info(
		'pos ' + [b.x, b.y, b.z, b.pos.x, b.dimension, b.biomeId].join('/')
	)
	console.info(
		'dir ' +
			[b.down.y, b.up.y, b.north.z, b.south.z, b.west.x, b.east.x].join('/')
	)
	console.info(
		'offset ' +
			[
				b.offset('up').y,
				pair.x,
				other.x,
				other.y,
				other.z,
				copy.equals(b),
				copy.pos.equals(b.pos),
				copy.equals('minecraft:birch_log'),
				copy.equals(copy)
			].join('/')
	)
	console.info(
		'cache ' + [prior, cached, copy.id, b.properties.axis].join('/')
	)
	console.info(
		'tags ' +
			[
				b.hasTag('minecraft:logs'),
				b.hasTag('minecraft:planks'),
				b.tags.size() > 0,
				b.item.id
			].join('/')
	)
	console.info(
		'sky ' +
			[
				b.up.canSeeSky,
				b.up.canSeeSkyFromBelowWater(),
				b.up.skyLight,
				b.up.blockLight
			].join('/')
	)
	console.info(
		'world ' +
			[
				level.isOverworld(),
				event.server.getLevel('minecraft:the_nether').isOverworld(),
				level.players.size()
			].join('/')
	)
})
```

## What it does

Starting at (2, 80, 3), `block.offset('east', 2)` reached x = 4. The three-number form `block.offset(1, 2, 3)` reached (3, 82, 6). The six direction properties each moved one block.
