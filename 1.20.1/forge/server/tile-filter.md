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

`kubejs/server_scripts/tile-filter.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`Block.entity(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:chest'` | Entity type selected by the modifier. |

`Block.entity(id).data(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:chest'` | Entity type selected by the modifier. |
| `predicate` | `n => { … }` | Decides which values match. |

`Block.entity(id).data(predicate)` combines the block entity type with a condition on its saved data.

## Example

```javascript
// Match a block entity by type.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Match a block entity by type.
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
	// Match a block entity by type.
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

The predicate `Block.entity('minecraft:chest')` matched the chest and rejected the air above it. Adding `.data(n => n.Items.size() === 1)` rejected the empty chest and matched after inserting an apple. A BlockEntityPredicate constructed for the chest ID ran its data callback once for the chest. After replacing the chest with a barrel and then stone, neither replacement invoked the callback. The chest predicate rejected an oak log.
