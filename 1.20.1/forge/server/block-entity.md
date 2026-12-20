---
title: "Find a block entity"
topic_id: core.server.block-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-entity.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/block-entity.js`

```javascript
// Find a block entity.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Find a block entity.
	const b = l.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	const inv = b.inventory
	// Choose a slot, then build its stack from the item ID and count.
	inv.setStackInSlot(0, Item.of('minecraft:flint', 3))
	const chest = l.getBlock(b.entity.blockPos)
	const data = b.entityData
	// Pass the key and string value.
	data.putString('CustomName', '"Store"')
	b.entityData = data
	b.mergeEntityData({ Lock: 'key' })
	const log = b.east
	log.set('minecraft:oak_log')
	const rock = b.west
	rock.set('minecraft:stone')
	console.info(
		'entity ' +
			[
				b.entityId,
				chest.id,
				chest.pos.equals(b.pos),
				log.entityId,
				log.entityData == null
			].join('/')
	)
	console.info(
		'read ' +
			[
				b.entityData.getString('Lock'),
				b.entity.displayName.string,
				b.inventory.getStackInSlot(0).count
			].join('/')
	)
	console.info(
		'side ' +
			[
				inv.slots,
				b.getInventory('south').getStackInSlot(0).id,
				log.inventory == null
			].join('/')
	)
	console.info(
		'drops ' +
			[
				log.getDrops().get(0).id,
				// Find a block entity.
				rock.getDrops(null, Item.of('minecraft:diamond_pickaxe')).get(0).id
			].join('/')
	)
	console.info(
		'players ' +
			[b.getPlayersInRadius().size(), b.getPlayersInRadius(4).size()].join('/')
	)
})
```

## What it does

On a chest, `block.entityId` returned `minecraft:chest`. An oak log gave `minecraft:air` and no entity data.

## Issues

Passing a chest entity directly into `level.getBlock` was ambiguous. The call `level.getBlock(block.entity.blockPos)` returned the chest at the expected position.
