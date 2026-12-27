---
title: Change the row count of a chest menu
topic_id: core.server.player-menu-change-rows
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-change-rows.example
section: Server scripts
related:
  - core.server.player-menu-button
  - core.server.player-menu-lookup
  - core.server.player-menu-dismiss
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click green concrete with your main hand. Left-click the diamond hoe twice, then close the menu.

## Syntax

`player.openChestGUI(title, rows, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `Text.of('Garden')` | Title displayed to the player. |
| `rows` | `rows` | Number of slot rows in the inventory. |
| `callback` | `menu => { … }` | Configures the slots in the chest menu. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:green_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.openChestGUI(title, rows, callback)` replaces the current menu when the row count changes. Expect the previous close handler to run.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Start with one row when the player uses green concrete.
// Match minecraft:green_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:green_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Keep the same player and title when changing the row count.
	const player = event.player
	function show(rows) {
		// Title, rows, menu callback.
		player.openChestGUI(Text.of('Garden'), rows, menu => {
			// Index, amount, simulate only.
			menu.slot(0, 0, slot => {
				slot.item = Item.of('minecraft:diamond_hoe')
				slot.leftClicked = click => show(rows === 1 ? 3 : 1)
			})
			menu.closed = () => console.info('RESULT rowchange.closed ' + rows)
			// Column, row.
			console.info('RESULT rowchange.last ' + menu.getSlot(8, rows - 1).index)
		})
	}
	show(1)
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The menu switches from one row to three and back to one. The title stays the same. Changing the row count creates a new server menu and calls the previous close handler. The last slot index changes from 8 to 26 and back to 8.
