---
title: "List block IDs in a tag"
topic_id: core.server.block-tag-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-tag-ids.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-tag-ids.js`

```javascript
// List block IDs in a tag.
ServerEvents.loaded(event => {
	const item = Item.of('minecraft:diamond_hoe')
	const id = Utils.id('minecraft:diamond_hoe')
	const map = Item.getTypeToStackMap()
	const list = Item.getVariants(item)
	const logs = Block.getTaggedIds('minecraft:logs')
	const block = Block.getBlock('minecraft:oak_log')
	console.info(
		'CORE1201 types ' +
			[
				Item.getTypeList().contains('minecraft:diamond_hoe'),
				Block.getTypeList().contains('minecraft:oak_log'),
				Block.getId(block)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 items ' +
			[
				Item.getList().size() >= Item.getTypeList().size(),
				map.containsKey(id),
				list.size(),
				list.iterator().next().id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 logs ' +
			[
				logs.contains(Utils.id('minecraft:oak_log')),
				logs.contains(Utils.id('minecraft:oak_planks'))
			].join('/') +
			' END'
	)
})
```

## What it does

The result of `Block.getTaggedIds('minecraft:logs')` included the resource location for oak logs and excluded oak planks. To look up a string ID across registered block types, use `Block.getTypeList()`. The block and fluid lookup wrappers could also be instantiated directly on this server.
