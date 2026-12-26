---
title: "Read a sided inventory"
topic_id: core.server.read-inventory
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-inventory.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/read-inventory.js`

Reserve the chest position at (1, 80, 1) and its east and west neighbors. The example replaces all three blocks and locks the chest.

## Syntax

`b.getInventory(side).getStackInSlot(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `side` | `'south'` | Face used to access the block. |
| `value` | `0` | Index of the slot to inspect. |

`block.getInventory(side)` reads the inventory from a specified face. Slots start at zero.

## Example

```javascript
// Read a sided inventory.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Read a sided inventory.
	const b = l.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	// Read the chest inventory.
	const inv = b.inventory
	// Choose a slot, then build its stack from the item ID and count.
	inv.setStackInSlot(0, Item.of('minecraft:flint', 3))
	// Look up the chest by entity position.
	const chest = l.getBlock(b.entity.blockPos)
	// Read the original chest compound.
	const data = b.entityData
	// Pass the key and string value.
	data.putString('CustomName', '"Store"')
	b.entityData = data
	b.mergeEntityData({ Lock: 'key' })
	// Use the eastern neighbor for the log.
	const log = b.east
	log.set('minecraft:oak_log')
	// Use the western neighbor for stone.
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
				// Read a sided inventory.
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

Use `block.getInventory('south').getStackInSlot(0)` to read a chest from the south. This matched the flint stack in slot zero. An oak log returned no inventory.
