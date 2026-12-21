---
title: "Read light levels"
topic_id: core.server.light
kind: guide
folders:
  - server_scripts
examples:
  - core.server.light.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/light.js`

## Syntax

`block.skyLight` reads sky illumination. Compare `block.blockLight` at the same position.

## Example

```javascript
// Read light levels.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const level = event.server.overworld()
	// Read light levels.
	const b = level.getBlock(2, 80, 3)
	// Read light levels.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Get a second wrapper for the position.
	const copy = level.getBlock(b.pos)
	// Read light levels.
	const pair = b.offset('east', 2)
	// Read light levels.
	const other = b.offset(1, 2, 3)
	// Read the ID before replacement.
	const prior = copy.id
	// Read light levels.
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

In open air above the test log, `skyLight` returned 15 and `blockLight` returned zero. Both sky visibility checks returned true. A stone block one block overhead reduced sky light to 14 and both visibility checks returned false. Removing it restored the original readings. Allow time for lighting to update before reading it again.
