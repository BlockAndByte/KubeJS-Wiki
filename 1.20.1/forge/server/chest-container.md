---
title: "Access a chest as a vanilla container"
topic_id: core.server.chest-container
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-container.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chest-container.js`

```javascript
// Access a chest as a vanilla container.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Access a chest as a vanilla container.
	const b = l.getBlock(0, 80, 0)
	b.set('minecraft:chest')
	const inv = b.inventory
	const type = Block.entity('minecraft:chest')
	const check = Block.entity('minecraft:chest').data(n => n.Items.size() === 1)
	const empty = check.check(b)
	// Access a chest as a vanilla container.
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

The Forge inventory reported itself mutable and accepted an apple. Its `asContainer()` returned null. For this single chest, `block.entity.asContainer()` returned the 27-slot vanilla container. For a vanilla chest, the inventory wrapper returned null from `getBlock(level)`. Calling `setChanged()` on that wrapper left the chunk unmarked. Calling it on the chest block entity marked the chunk for saving.
