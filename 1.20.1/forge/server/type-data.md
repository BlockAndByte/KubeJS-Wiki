---
title: "Share data across a block or item type"
topic_id: core.server.type-data
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.type-data.example1
  - core.server.type-data.example2
---

> Use an isolated test world.

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/type-data.js`

The startup script also changes granite sounds and lets random ticks turn granite into diorite.

## Syntax

`log.typeData` stores information shared by the block type. Compare two logs with different axes.

## Examples

```javascript
// Prepare the startup bindings for this example.
BlockEvents.modification(event => {
	// Prepare the startup bindings for this example.
	event.modify('minecraft:granite', block => {
		block.soundType = 'wood'
		block.setIsRandomlyTicking(true)
		block.randomTickCallback = ctx => ctx.block.set('minecraft:diorite')
	})
})
```

`kubejs/server_scripts/type-data.js`

```javascript
// Share data across a block or item type.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	// Share data across a block or item type.
	const b = l.getBlock(1, 80, 0)
	// Share data across a block or item type.
	b.setBlockState(Utils.parseBlockState('minecraft:granite'), 3)
	// Read the placed granite state.
	const s = b.blockState
	// Check its configured sound.
	const sound = s.soundType
	// Load the vanilla sound constants.
	const T = Java.loadClass('net.minecraft.world.level.block.SoundType')
	// Share data across a block or item type.
	s.randomTick(l, b.pos, l.random)
	// Prepare one log.
	const log = b.up
	log.set('minecraft:oak_log')
	// Store the integer under the specified key.
	log.typeData.putInt('sample', 42)
	// Place a second log facing another axis.
	const other = log.east
	// Share data across a block or item type.
	other.set('minecraft:oak_log', { axis: 'x' })
	// Prepare a separate item data check.
	const stick = Item.of('minecraft:stick')
	// Store the integer under the specified key.
	stick.typeData.putInt('key', 22)
	console.info(
		'stone ' +
			[
				s.block.id,
				s.isRandomlyTicking(),
				sound === T.WOOD,
				// Share data across a block or item type.
				l.getBlock(1, 80, 0).id
			].join('/')
	)
	console.info(
		'types ' +
			[
				other.typeData.getInt('sample'),
				other.blockState.block.blockStates.size(),
				Item.of('minecraft:stick').typeData.getInt('key'),
				Item.of('minecraft:coal').typeData.contains('key')
			].join('/')
	)
})
```

## What it does

A value written to one oak log's `typeData` was available on another oak log facing a different direction. Two stick stacks also shared a value while coal did not. This test did not check persistence across restarts. The diamond hoe stack read the value written to the underlying item’s `typeData`. Data stored on the stone block type was still present when the block was looked up again. Granite had no entry for the same key. For stone, `id` and `idLocation` both represented minecraft:stone, and `mod` returned minecraft.
