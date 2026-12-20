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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/light.js`

```javascript
// Read light levels.
ServerEvents.loaded(event => {
	const level = event.server.overworld()
	// Read light levels.
	const b = level.getBlock(2, 80, 3)
	// Read light levels.
	b.set('minecraft:oak_log', { axis: 'x' })
	const copy = level.getBlock(b.pos)
	// Read light levels.
	const pair = b.offset('east', 2)
	// Read light levels.
	const other = b.offset(1, 2, 3)
	const prior = copy.id
	// Read light levels.
	b.set('minecraft:birch_log', { axis: 'z' }, 3)
	const cached = copy.id
	copy.clearCache()
	console.info(
		'CORE1201 pos ' + [b.x, b.y, b.z, b.pos.x, b.dimension, b.biomeId].join('/') + ' END'
	)
	console.info(
		'CORE1201 dir ' +
			[b.down.y, b.up.y, b.north.z, b.south.z, b.west.x, b.east.x].join('/') +
			' END'
	)
	console.info(
		'CORE1201 offset ' +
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
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 cache ' + [prior, cached, copy.id, b.properties.axis].join('/') + ' END'
	)
	console.info(
		'CORE1201 tags ' +
			[
				b.hasTag('minecraft:logs'),
				b.hasTag('minecraft:planks'),
				b.tags.size() > 0,
				b.item.id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 sky ' +
			[
				b.up.canSeeSky,
				b.up.canSeeSkyFromBelowWater(),
				b.up.skyLight,
				b.up.blockLight
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 world ' +
			[
				level.isOverworld(),
				event.server.getLevel('minecraft:the_nether').isOverworld(),
				level.players.size()
			].join('/') +
			' END'
	)
})
```

## What it does

In open air above the test log, `skyLight` returned 15 and `blockLight` returned zero. Both sky visibility checks returned true. A stone block one block overhead reduced sky light to 14 and both visibility checks returned false. Removing it restored the original readings. Allow time for lighting to update before reading it again.
