---
title: "Look up block drops"
topic_id: core.server.block-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-drops.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-drops.js`

```javascript
// Look up block drops.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Look up block drops.
	const b = l.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	const inv = b.inventory
	// Pass the item and count or data.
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
		'CORE1201 entity ' +
			[
				b.entityId,
				chest.id,
				chest.pos.equals(b.pos),
				log.entityId,
				log.entityData == null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 read ' +
			[
				b.entityData.getString('Lock'),
				b.entity.displayName.string,
				b.inventory.getStackInSlot(0).count
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 side ' +
			[
				inv.slots,
				b.getInventory('south').getStackInSlot(0).id,
				log.inventory == null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 drops ' +
			[
				log.getDrops().get(0).id,
				// Look up block drops.
				rock.getDrops(null, Item.of('minecraft:diamond_pickaxe')).get(0).id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 players ' +
			[b.getPlayersInRadius().size(), b.getPlayersInRadius(4).size()].join('/') +
			' END'
	)
})
```

## What it does

The no-argument `getDrops()` call on an oak log returned an oak log. On stone, `getDrops(null, Item.of('minecraft:diamond_pickaxe'))` returned cobblestone.
