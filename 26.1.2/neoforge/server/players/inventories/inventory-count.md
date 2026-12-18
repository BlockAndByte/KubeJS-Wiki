---
title: Count items and occupied slots
topic_id: core.server.inventory-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-count.example
section: Server scripts
related:
  - core.server.inventory-local-count-items
  - core.server.inventory-local-count-all
  - core.server.inventory-local-occupied
  - core.server.inventory-local-occupied-match
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the inventory result in inv.
	const inv = block.inventory
	if (!inv.empty) return
	// inv.insertItem: index, stack, simulate only. Item.of: item, count.
	inv.insertItem(2, Item.of('minecraft:stick', 3), false)
	// Index, stack, simulate only.
	inv.insertItem(4, Item.of('minecraft:diamond_hoe'), false)
	// Set the initial counts value.
	const counts = [
		inv.find(),
		inv.find('minecraft:diamond_hoe'),
		inv.count(),
		inv.count('minecraft:stick'),
		inv.countNonEmpty(),
		inv.countNonEmpty('minecraft:stick'),
		inv.allItems.size()
	]
	// Index, amount, simulate only.
	inv.extractItem(2, 3, false)
	// Index, amount, simulate only.
	inv.extractItem(4, 1, false)
	console.info('inventory-count ' + counts.join(' / '))
})
```

## What it does

Right-click a spare empty barrel. The first occupied slot is 2 and the hoe is in slot 4. Four items occupy two slots. Three sticks occupy one of those slots. `getAllItems()` returned two entries. The example removes both stacks.
