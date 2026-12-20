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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/type-data.js`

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
	const l = event.server.overworld()
	// Share data across a block or item type.
	const b = l.getBlock(1, 80, 0)
	// Share data across a block or item type.
	b.setBlockState(Utils.parseBlockState('minecraft:granite'), 3)
	const s = b.blockState
	const sound = s.soundType
	const T = Java.loadClass('net.minecraft.world.level.block.SoundType')
	// Share data across a block or item type.
	s.randomTick(l, b.pos, l.random)
	const log = b.up
	log.set('minecraft:oak_log')
	// Pass the key and integer value.
	log.typeData.putInt('sample', 42)
	const other = log.east
	// Share data across a block or item type.
	other.set('minecraft:oak_log', { axis: 'x' })
	const stick = Item.of('minecraft:stick')
	// Pass the key and integer value.
	stick.typeData.putInt('key', 22)
	console.info(
		'CORE1201 stone ' +
			[
				s.block.id,
				s.isRandomlyTicking(),
				sound === T.WOOD,
				// Share data across a block or item type.
				l.getBlock(1, 80, 0).id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 types ' +
			[
				other.typeData.getInt('sample'),
				other.blockState.block.blockStates.size(),
				Item.of('minecraft:stick').typeData.getInt('key'),
				Item.of('minecraft:coal').typeData.contains('key')
			].join('/') +
			' END'
	)
})
```

## What it does

A value written to one oak log's `typeData` was available on another oak log facing a different direction. Two stick stacks also shared a value while coal did not. This test did not check persistence across restarts. The diamond hoe stack read the value written to the underlying item’s `typeData`. Data stored on the stone block type was still present when the block was looked up again. Granite had no entry for the same key. For stone, `id` and `idLocation` both represented minecraft:stone, and `mod` returned minecraft.
