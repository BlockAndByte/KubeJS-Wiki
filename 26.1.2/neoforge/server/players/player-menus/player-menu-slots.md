---
title: Fill three adjacent chest menu slots
topic_id: core.server.player-menu-slots
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-slots.example
section: Server scripts
related:
  - core.server.player-menu-slot
  - core.server.player-menu-inventory-clicks
  - core.server.player-menu-double-clicked
  - core.server.player-menu-swapped
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an orange concrete with your main hand. Read the result in the server log.

## Syntax

`menu.slot(x1, y1, x2, y2, callback)` visits a rectangle from the top-left to the bottom-right corner, including both endpoints.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:orange_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:orange_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:orange_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Column, first row, last column, last row, slot callback.
		menu.slot(0, 0, 2, 0, slot => {
			slot.item = Item.of('minecraft:diamond')
		})
	})
	console.info(
		'player-menu-slots ' +
			[0, 1, 2, 3].map(i => player.containerMenu.getSlot(i).item.id).join(', ')
	)
})
```

## What it does

Fills slots 0 through 2 in the first row. Both endpoints are included. Slot 3 stayed empty.

`menu.slot(1, 1, 3, 2, callback)` visited slots 10, 11, 12, 19, 20 and 21 in that order. Reversing the corners visited no slots.
