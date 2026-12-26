---
title: "Restore a block inventory from saved data"
topic_id: core.server.inventory-attachment-read
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.inventory-attachment-read.example1
  - core.server.inventory-attachment-read.example2
---

> Use an isolated test world. This can replace items in the inventory.

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/inventory-attachment-read.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`inv.readAttachment(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `data` | Data supplied to the call. |

`inv.readAttachment(data)` reloads saved slots after the script adds an invalid slot to the sample data.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Prepare the startup bindings for this example.
	event.create('tool_case').blockEntity(info => info.inventory(3, 1))
})
```

`kubejs/server_scripts/inventory-attachment-read.js`

```javascript
// Restore a block inventory from saved data.
let drops = []
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:item', event => {
	if (event.entity.item.id === 'minecraft:diamond_hoe') drops.push(event.entity.item.count)
})
// Test restoration after the world loads.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	// Restore a block inventory from saved data.
	const b = l.getBlock(0, 80, 0)
	b.set('kubejs:tool_case')
	// Read the tool case block entity.
	const tile = b.entity
	// Get its inventory attachment.
	const inv = tile.attachments[0]
	// Restore a block inventory from saved data.
	inv.setItem(2, Item.of('minecraft:diamond_hoe'))
	// Save the current slots.
	const data = inv.writeAttachment()
	// Restore a block inventory from saved data.
	const items = data.getList('items', 10)
	// Make a copy for the invalid slot check.
	const err = items.getCompound(0).copy()
	// Restore a block inventory from saved data.
	err.putByte('Slot', 99)
	items.add(err)

	// Restore a block inventory from saved data.
	inv.setItem(0, Item.of('minecraft:stick'))
	inv.readAttachment(data)
	console.info(
		'restore ' +
			[
				items.size(),
				items.getCompound(0).getByte('Slot'),
				inv.getItem(0).isEmpty(),
				inv.getItem(2).id,
				inv.countItem(Item.of('minecraft:diamond_hoe').item)
			].join('/')
	)
	b.set('minecraft:air')
	console.info(
		'drop ' + [inv.isEmpty(), drops.length, drops[0]].join('/')
	)
})
```

## What it does

writeAttachment recorded the diamond hoe in slot two. readAttachment cleared the existing contents before restoring that slot and skipped the out-of-range slot 99. Removing the block emptied the inventory and spawned one hoe. Calling onRemove with air as the replacement state emptied the attached inventory and dropped its single diamond hoe.
