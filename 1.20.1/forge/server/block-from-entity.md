---
title: "Find a block from its block entity"
topic_id: core.server.block-from-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-from-entity.example1
---

> Use an isolated test world. This can replace items in the inventory.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-from-entity.js`

```javascript
// Find a block from its block entity.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Find a block from its block entity.
	const b = l.getBlock(5, 80, 5)
	b.set('minecraft:chest')
	const tile = b.entity
	let ambiguous = false
	try {
		l.getBlock(tile)
	} catch (err) {
		ambiguous = String(err).includes('ambiguous')
	}
	console.info('CORE1201 overload ' + ambiguous + ' END')
	function explicit(signature) {
		try {
			l[signature](tile)
			return true
		} catch (e) {
			if (!String(e).includes('Cannot find function')) throw e
			return false
		}
	}
	console.info(
		'CORE1201 names ' +
			[
				explicit('getBlock(net.minecraft.world.level.block.entity.BlockEntity)'),
				explicit('kjs$getBlock(net.minecraft.world.level.block.entity.BlockEntity)')
			].join('/') +
			' END'
	)
	const linked = l.getBlock(tile.blockPos)
	// Find a block from its block entity.
	linked.inventory.setStackInSlot(2, Item.of('minecraft:diamond_hoe'))
	// Find a block from its block entity.
	const fromPos = l.getBlock(5, 80, 5)
	console.info(
		'CORE1201 tile ' +
			[
				linked.id,
				linked.pos.equals(b.pos),
				linked.entity === tile,
				fromPos.entity === tile
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 change ' +
			[b.inventory.getStackInSlot(2).id, fromPos.inventory.getStackInSlot(2).id].join(
				'/'
			) +
			' END'
	)
})
```

## What it does

Use `level.getBlock(tile.blockPos)` to reach a chest from its block entity. The returned block pointed to the original chest. A diamond hoe inserted through this lookup was present in the same slot through coordinate lookup. The Java class `dev.latvian.mods.kubejs.level.BlockContainerJS` also accepts a block entity directly or a level and position. Both wrappers accessed the same chest. Flint placed through one was visible through the other. A separate client check confirmed that passing the position also works on `Client.level`.

## Issues

`level.getBlock(tile)` was ambiguous for a chest. Neither `getBlock` nor `kjs$getBlock` exposed an explicit `BlockEntity` signature in this test.
