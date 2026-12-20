---
title: "Match a block entity by type"
topic_id: core.server.tile-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tile-filter.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tile-filter.js`

```javascript
// Match a block entity by type.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Match a block entity by type.
	const b = l.getBlock(0, 80, 0)
	b.set('minecraft:chest')
	const inv = b.inventory
	const type = Block.entity('minecraft:chest')
	const check = Block.entity('minecraft:chest').data(n => n.Items.size() === 1)
	const empty = check.check(b)
	// Match a block entity by type.
	inv.setStackInSlot(0, Item.of('minecraft:apple'))
	inv.setChanged()
	const c = inv.asContainer()
	const full = check.check(b)
	console.info(
		'CORE1201 tile ' + [type.check(b), type.check(b.up), empty, full].join('/') + ' END'
	)
	console.info(
		'CORE1201 inv ' +
			[
				inv.isMutable(),
				c == null,
				inv.getStackInSlot(0).id,
				b.entity.asContainer().getContainerSize()
			].join('/') +
			' END'
	)
})
```

## What it does

The predicate `Block.entity('minecraft:chest')` matched the chest and rejected the air above it. Adding `.data(n => n.Items.size() === 1)` rejected the empty chest and matched after inserting an apple. A BlockEntityPredicate constructed for the chest ID ran its data callback once for the chest. After replacing the chest with a barrel and then stone, neither replacement invoked the callback. The chest predicate rejected an oak log.
