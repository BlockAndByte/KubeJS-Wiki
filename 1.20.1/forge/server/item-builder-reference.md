---
title: "Check an item builder reference"
topic_id: core.server.item-builder-reference
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.item-builder-reference.example1
  - core.server.item-builder-reference.example2
---

> Use an isolated test world.

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/item-builder-reference.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	global.firstTile = event.create('first_tile')
	global.secondTile = event.create('second_tile')
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	global.firstTool = event.create('first_tool')
	global.secondTool = event.create('second_tool')
})
```

`kubejs/server_scripts/item-builder-reference.js`

```javascript
// Check an item builder reference.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const a = global.firstTile
	const b = global.secondTile
	const prop = a.createProperties()
	// Check an item builder reference.
	const pos = l.getBlock(1, 80, 1)
	pos.set('kubejs:first_tile')
	const block = pos.blockState.block
	const tool = Item.of('kubejs:first_tool').item
	// Check an item builder reference.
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
			'plain ' +
				[
					stone.getBlockBuilder() === b,
					stick.getItemBuilder() === global.secondTool
				].join('/')
		)
		block.setBlockBuilder(b)
		tool.setItemBuilder(global.secondTool)
		console.info(
			'changed ' +
				[
					block.getBlockBuilder() === b,
					tool.getItemBuilder() === global.secondTool,
					block.id,
					tool.id
				].join('/')
		)
	} finally {
		stone.setBlockBuilder(originalBlock)
		stick.setItemBuilder(originalItem)
		block.setBlockBuilder(a)
		tool.setItemBuilder(global.firstTool)
	}
	console.info(
		'source ' +
			before
				.concat([
					stone.getBlockBuilder() === originalBlock,
					stick.getItemBuilder() === originalItem,
					block.getBlockBuilder() === a,
					tool.getItemBuilder() === global.firstTool
				])
				.join('/')
	)
})
```

## What it does

The vanilla stick returned the temporarily assigned builder after setItemBuilder. A basic custom item kept returning its original builder. Both items kept their registered IDs.
