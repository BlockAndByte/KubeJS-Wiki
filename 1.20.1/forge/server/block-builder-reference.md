---
title: "Check a block builder reference"
topic_id: core.server.block-builder-reference
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.block-builder-reference.example1
  - core.server.block-builder-reference.example2
---

> Use an isolated test world.

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/block-builder-reference.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	global.firstTile = event.create('first_tile')
	global.secondTile = event.create('second_tile')
})
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	global.firstTool = event.create('first_tool')
	global.secondTool = event.create('second_tool')
})
```

`kubejs/server_scripts/block-builder-reference.js`

```javascript
// Check a block builder reference.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const a = global.firstTile
	const b = global.secondTile
	const prop = a.createProperties()
	// Check a block builder reference.
	const pos = l.getBlock(1, 80, 1)
	pos.set('kubejs:first_tile')
	const block = pos.blockState.block
	const tool = Item.of('kubejs:first_tool').item
	// Check a block builder reference.
	const plain = l.getBlock(0, 80, 0)
	plain.set('minecraft:stone')
	const stone = plain.blockState.block
	const stick = Item.of('minecraft:stick').item
	const originalBlock = stone.getBlockBuilder()
	const originalItem = stick.getItemBuilder()
	const before = [
		prop.blockBuilder === a,
		block.getBlockBuilder() === a,
		tool.getItemBuilder() === global.firstTool
	]
	try {
		stone.setBlockBuilder(b)
		stick.setItemBuilder(global.secondTool)
		console.info(
			'CORE1201 plain ' +
				[
					stone.getBlockBuilder() === b,
					stick.getItemBuilder() === global.secondTool
				].join('/') +
				' END'
		)
		block.setBlockBuilder(b)
		tool.setItemBuilder(global.secondTool)
		console.info(
			'CORE1201 changed ' +
				[
					block.getBlockBuilder() === b,
					tool.getItemBuilder() === global.secondTool,
					block.id,
					tool.id
				].join('/') +
				' END'
		)
	} finally {
		stone.setBlockBuilder(originalBlock)
		stick.setItemBuilder(originalItem)
		block.setBlockBuilder(a)
		tool.setItemBuilder(global.firstTool)
	}
	console.info(
		'CORE1201 source ' +
			before
				.concat([
					stone.getBlockBuilder() === originalBlock,
					stick.getItemBuilder() === originalItem,
					block.getBlockBuilder() === a,
					tool.getItemBuilder() === global.firstTool
				])
				.join('/') +
			' END'
	)
})
```

## What it does

createProperties retained the original block builder. The stone block returned a temporary builder assigned with setBlockBuilder, while a basic custom block still returned its original builder. This checks the reference only.
