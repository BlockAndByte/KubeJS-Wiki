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

`kubejs/server_scripts/chest-container.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`inv.asContainer()`

`b.entity.asContainer().getContainerSize()`

`inv.asContainer()` can return `null` on the Forge wrapper. The chest block entity provides another path to the container.

## Example

```javascript
// Access a chest as a vanilla container.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Access a chest as a vanilla container.
	const b = l.getBlock(0, 80, 0)
	b.set('minecraft:chest')
	// Read the chest inventory.
	const inv = b.inventory
	// Match the chest type.
	const type = Block.entity('minecraft:chest')
	// Require one saved entry.
	const check = Block.entity('minecraft:chest').data(n => n.Items.size() === 1)
	// Test the empty chest.
	const empty = check.check(b)
	// Access a chest as a vanilla container.
	inv.setStackInSlot(0, Item.of('minecraft:apple'))
	inv.setChanged()
	// Try the Forge container accessor.
	const c = inv.asContainer()
	// Repeat after adding the apple.
	const full = check.check(b)
	console.info(
		'tile ' + [type.check(b), type.check(b.up), empty, full].join('/')
	)
	console.info(
		'inv ' +
			[
				inv.isMutable(),
				c == null,
				inv.getStackInSlot(0).id,
				b.entity.asContainer().getContainerSize()
			].join('/')
	)
})
```

## What it does

The Forge inventory reported itself mutable and accepted an apple. Its `asContainer()` returned null. For this single chest, `block.entity.asContainer()` returned the 27-slot vanilla container. For a vanilla chest, the inventory wrapper returned null from `getBlock(level)`. Calling `setChanged()` on that wrapper left the chunk unmarked. Calling it on the chest block entity marked the chunk for saving.
