---
title: "Configure chest menu slots"
topic_id: core.server.player-menu-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-slot.example
section: Server scripts
related:
  - core.server.player-menu-lookup
  - core.server.player-menu-dismiss
  - core.server.player-menu-inventory-clicks
---

Choose the form that fits your script. Run the examples separately.

## Configure a chest menu slot

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a brown concrete with your main hand. Read the result in the server log.

### Syntax

`menu.slot(column, row, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `0` | Position of the slot in the menu grid. |
| `row` | `0` | Position of the slot in the menu grid. |
| `callback` | `slot => { … }` | Configures the selected slot and its interaction handlers. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:brown_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`menu.slot(column, row, callback)` passes one slot to the callback. Both coordinates start at zero.

The example reads `event.hand` from the callback parameter.

### Example

```javascript
// Match minecraft:brown_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:brown_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Index, amount, simulate only.
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
		})
	})
	console.info('player-menu-slot ' + player.containerMenu.getSlot(0).item.id)
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

### What it does

Places a diamond hoe in the first menu slot. The server read back `minecraft:diamond_hoe` at index zero.

The three-argument `openChestGUI` limits the chest to one through six rows. Requesting zero rows gave nine chest slots. Requesting eight gave 54. Both menus also included 36 player slots.

## Fill three adjacent chest menu slots

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an orange concrete with your main hand. Read the result in the server log.

### Syntax

`menu.slot(x1, y1, x2, y2, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x1` | `0` | Coordinates of the first corner of the slot. |
| `y1` | `0` | Coordinates of the first corner of the slot. |
| `x2` | `2` | Coordinates of the opposite corner of the slot. |
| `y2` | `0` | Coordinates of the opposite corner of the slot. |
| `callback` | `slot => { … }` | Configures the selected slot and its interaction handlers. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:orange_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`menu.slot(x1, y1, x2, y2, callback)` visits a rectangle from the top-left to the bottom-right corner, including both endpoints.

The example reads `event.hand` from the callback parameter.

### Example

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

### What it does

Fills slots 0 through 2 in the first row. Both endpoints are included. Slot 3 stayed empty.

`menu.slot(1, 1, 3, 2, callback)` visited slots 10, 11, 12, 19, 20 and 21 in that order. Reversing the corners visited no slots.
