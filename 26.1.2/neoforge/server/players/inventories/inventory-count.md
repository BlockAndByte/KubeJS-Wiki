---
title: Count items and occupied slots
topic_id: core.server.inventory-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-count.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`inv.count()`

`inv.count(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:stick'` | Restricts the count to matching stacks. |

`inv.countNonEmpty()`

`inv.countNonEmpty(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:stick'` | Restricts the count to matching stacks. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`inv.count()` totals individual items. Compare `inv.countNonEmpty()` for occupied slots.

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Read the clicked block inventory.
	const inv = block.inventory
	if (!inv.empty) return
	// inv.insertItem: index, stack, simulate only. Item.of: item, count.
	inv.insertItem(2, Item.of('minecraft:stick', 3), false)
	// Index, stack, simulate only.
	inv.insertItem(4, Item.of('minecraft:diamond_hoe'), false)
	// Compare slot indices, item counts and occupied slots before cleanup.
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
