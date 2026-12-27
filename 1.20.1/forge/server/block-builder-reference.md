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

`kubejs/startup_scripts/block-builder-reference.js`

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'first_tile'` | Registry name for the new entry. |

`event.create(id)` registers each test block or item at startup. Use a disposable world. The server check writes to `1 80 1` and `0 80 0` and temporarily changes the builders on stone and sticks.

## Examples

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

`kubejs/server_scripts/block-builder-reference.js`

```javascript
// Check a block builder reference.
ServerEvents.loaded(event => {
	// Get the overworld.
	const l = event.server.overworld()
	// Read the first tile builder.
	const a = global.firstTile
	// Keep the second builder for the swap.
	const b = global.secondTile
	// Create properties for the first tile.
	const prop = a.createProperties()
	// Check a block builder reference.
	const pos = l.getBlock(1, 80, 1)
	pos.set('kubejs:first_tile')
	// Read the placed block.
	const block = pos.blockState.block
	// Look up the custom tool.
	const tool = Item.of('kubejs:first_tool').item
	// Check a block builder reference.
	const plain = l.getBlock(0, 80, 0)
	plain.set('minecraft:stone')
	// Read the stone block.
	const stone = plain.blockState.block
	// Look up the stick.
	const stick = Item.of('minecraft:stick').item
	// Save the stone builder for restoration.
	const originalBlock = stone.getBlockBuilder()
	// Save the stick builder for restoration.
	const originalItem = stick.getItemBuilder()
	// Compare the original builder references.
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

### Example with optional settings

Replace `event.create('first_tile')` with the following expression. Keep the rest of the chain in place.

`event.create('first_tile').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

createProperties retained the original block builder. The stone block returned a temporary builder assigned with setBlockBuilder, while a basic custom block still returned its original builder. This checks the reference only.
