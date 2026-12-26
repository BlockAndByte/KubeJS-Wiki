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

`kubejs/server_scripts/item-variants.js`

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.getVariants(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `item` | Item or stack to use. |

Runs when the server finishes loading.

## Example

```javascript
// Look up registered item variants.
ServerEvents.loaded(event => {
	// Create a diamond hoe stack.
	const item = Item.of('minecraft:diamond_hoe')
	// Build its resource ID.
	const id = Utils.id('minecraft:diamond_hoe')
	// Get the item to stack mapping.
	const map = Item.getTypeToStackMap()
	// List the hoe variants.
	const list = Item.getVariants(item)
	// List block IDs in the logs tag.
	const logs = Block.getTaggedIds('minecraft:logs')
	// Look up the oak log block.
	const block = Block.getBlock('minecraft:oak_log')
	console.info(
		'types ' +
			[
				Item.getTypeList().contains('minecraft:diamond_hoe'),
				Block.getTypeList().contains('minecraft:oak_log'),
				Block.getId(block)
			].join('/')
	)
	console.info(
		'items ' +
			[
				Item.getList().size() >= Item.getTypeList().size(),
				map.containsKey(id),
				list.size(),
				list.iterator().next().id
			].join('/')
	)
	console.info(
		'logs ' +
			[
				logs.contains(Utils.id('minecraft:oak_log')),
				logs.contains(Utils.id('minecraft:oak_planks'))
			].join('/')
	)
})
```

## What it does

The diamond hoe appeared in `Item.getTypeList()` and had a single variant in `Item.getVariants(Item.of('minecraft:diamond_hoe'))`. The corresponding resource location was a key in `Item.getTypeToStackMap()`. These results came from a dedicated server.
