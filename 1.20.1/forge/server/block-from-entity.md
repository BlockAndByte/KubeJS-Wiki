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

`kubejs/server_scripts/block-from-entity.js`

## Syntax

`level.getBlock(tile.blockPos)` uses a position to avoid an ambiguous block entity overload.

## Example

```javascript
// Find a block from its block entity.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Find a block from its block entity.
	const b = l.getBlock(5, 80, 5)
	b.set('minecraft:chest')
	// Read the chest block entity.
	const tile = b.entity
	let ambiguous = false
	try {
		l.getBlock(tile)
	} catch (err) {
		ambiguous = String(err).includes('ambiguous')
	}
	console.info('overload ' + ambiguous)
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
		'names ' +
			[
				explicit('getBlock(net.minecraft.world.level.block.entity.BlockEntity)'),
				explicit('kjs$getBlock(net.minecraft.world.level.block.entity.BlockEntity)')
			].join('/')
	)
	// Resolve the entity position to a block.
	const linked = l.getBlock(tile.blockPos)
	// Find a block from its block entity.
	linked.inventory.setStackInSlot(2, Item.of('minecraft:diamond_hoe'))
	// Find a block from its block entity.
	const fromPos = l.getBlock(5, 80, 5)
	console.info(
		'tile ' +
			[
				linked.id,
				linked.pos.equals(b.pos),
				linked.entity === tile,
				fromPos.entity === tile
			].join('/')
	)
	console.info(
		'change ' +
			[b.inventory.getStackInSlot(2).id, fromPos.inventory.getStackInSlot(2).id].join(
				'/'
			)
	)
})
```

## What it does

Use `level.getBlock(tile.blockPos)` to reach a chest from its block entity. The returned block pointed to the original chest. A diamond hoe inserted through this lookup was present in the same slot through coordinate lookup. The Java class `dev.latvian.mods.kubejs.level.BlockContainerJS` also accepts a block entity directly or a level and position. Both wrappers accessed the same chest. Flint placed through one was visible through the other. A separate client check confirmed that passing the position also works on `Client.level`.

## Issues

> `level.getBlock(tile)` was ambiguous for a chest. Neither `getBlock` nor `kjs$getBlock` exposed an explicit `BlockEntity` signature in this test.
