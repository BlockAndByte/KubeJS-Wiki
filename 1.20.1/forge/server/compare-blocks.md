---
title: "Compare block positions"
topic_id: core.server.compare-blocks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-blocks.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/compare-blocks.js`

## Syntax

`copy.equals(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `b` | Second value to compare. |

`copy.pos.equals(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `b.pos` | Second value to compare. |

`copy.pos.equals(b.pos)` compares positions. Check the dimension separately for blocks from different worlds.

## Example

```javascript
// Compare block positions.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const level = event.server.overworld()
	// Compare block positions.
	const b = level.getBlock(2, 80, 3)
	// Compare block positions.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Get a second wrapper for the position.
	const copy = level.getBlock(b.pos)
	// Compare block positions.
	const pair = b.offset('east', 2)
	// Compare block positions.
	const other = b.offset(1, 2, 3)
	// Read the ID before replacement.
	const prior = copy.id
	// Compare block positions.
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

Two separate block wrappers for the same position returned false from `equals`. Comparing their `pos` values with `equals` returned true. Compare dimensions too when positions may belong to different worlds.
