---
title: "Look up registered item variants"
topic_id: core.server.item-variants
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-variants.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-variants.js`

```javascript
// Look up registered item variants.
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

The diamond hoe appeared in `Item.getTypeList()` and had a single variant in `Item.getVariants(Item.of('minecraft:diamond_hoe'))`. The corresponding resource location was a key in `Item.getTypeToStackMap()`. These results came from a dedicated server.
