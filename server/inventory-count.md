---
layout: wiki
title: "Count items and occupied slots"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Store the inventory result in inv.
	const inv = block.getInventory()
	if (!inv.isEmpty()) return
	inv.insertItem(2, Item.of('minecraft:stick', 3), false)
	inv.insertItem(4, Item.of('minecraft:diamond_hoe'), false)
	// Set the initial counts value.
	const counts = [
		inv.find(),
		inv.find('minecraft:diamond_hoe'),
		inv.count(),
		inv.count('minecraft:stick'),
		inv.countNonEmpty(),
		inv.countNonEmpty('minecraft:stick'),
		inv.getAllItems().size()
	]
	inv.extractItem(2, 3, false)
	inv.extractItem(4, 1, false)
	console.info('inventory-count ' + counts.join(' / '))
})
```

## What it does

Right-click a spare empty barrel. The first occupied slot is 2 and the hoe is in slot 4. Four items occupy two slots. Three sticks occupy one of those slots. `getAllItems()` returned two entries. The example removes both stacks.
