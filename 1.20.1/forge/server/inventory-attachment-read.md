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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/inventory-attachment-read.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	// Prepare the startup bindings for this example.
	event.create('tool_case').blockEntity(info => info.inventory(3, 1))
})
```

`kubejs/server_scripts/inventory-attachment-read.js`

```javascript
// Restore a block inventory from saved data.
let drops = []
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:item', event => {
	if (event.entity.item.id === 'minecraft:diamond_hoe') drops.push(event.entity.item.count)
})
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Restore a block inventory from saved data.
	const b = l.getBlock(0, 80, 0)
	b.set('kubejs:tool_case')
	const tile = b.entity
	const inv = tile.attachments[0]
	// Restore a block inventory from saved data.
	inv.setItem(2, Item.of('minecraft:diamond_hoe'))
	const data = inv.writeAttachment()
	// Restore a block inventory from saved data.
	const items = data.getList('items', 10)
	const err = items.getCompound(0).copy()
	// Restore a block inventory from saved data.
	err.putByte('Slot', 99)
	items.add(err)

	// Restore a block inventory from saved data.
	inv.setItem(0, Item.of('minecraft:stick'))
	inv.readAttachment(data)
	console.info(
		'CORE1201 restore ' +
			[
				items.size(),
				items.getCompound(0).getByte('Slot'),
				inv.getItem(0).isEmpty(),
				inv.getItem(2).id,
				inv.countItem(Item.of('minecraft:diamond_hoe').item)
			].join('/') +
			' END'
	)
	b.set('minecraft:air')
	console.info(
		'CORE1201 drop ' + [inv.isEmpty(), drops.length, drops[0]].join('/') + ' END'
	)
})
```

## What it does

writeAttachment recorded the diamond hoe in slot two. readAttachment cleared the existing contents before restoring that slot and skipped the out-of-range slot 99. Removing the block emptied the inventory and spawned one hoe. Calling onRemove with air as the replacement state emptied the attached inventory and dropped its single diamond hoe.
