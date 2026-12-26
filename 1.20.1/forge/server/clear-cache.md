---
title: "Refresh cached block state"
topic_id: core.server.clear-cache
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-cache.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/clear-cache.js`

## Syntax

`copy.clearCache()`

Refreshes a previously read wrapper on its next lookup.

## Example

```javascript
// Refresh cached block state.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const level = event.server.overworld()
	// Refresh cached block state.
	const b = level.getBlock(2, 80, 3)
	// Refresh cached block state.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Get a second wrapper for the position.
	const copy = level.getBlock(b.pos)
	// Refresh cached block state.
	const pair = b.offset('east', 2)
	// Refresh cached block state.
	const other = b.offset(1, 2, 3)
	// Read the ID before replacement.
	const prior = copy.id
	// Refresh cached block state.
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

After replacing an oak log with a birch log, a second reference still returned oak. Calling `clearCache()` on that reference refreshed the ID to birch.
