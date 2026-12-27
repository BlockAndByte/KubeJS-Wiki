---
title: Count inventory clicks in a chest menu
topic_id: core.server.player-menu-inventory-clicks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-inventory-clicks.example
section: Server scripts
related:
  - core.server.player-menu-dismiss
  - core.server.player-menu-slot
  - core.server.player-menu-double-clicked
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Run this example on its own. Right-click lime concrete with your main hand. Click items in your inventory, then close the menu. Look for `menuread.slot` and `menuread.total` in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lime_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`menu.inventoryClicked` receives player inventory clicks when `menu.playerSlots` is enabled. Use the inventory index for lookups.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Open a two-row menu when the player uses lime concrete.
// Match minecraft:lime_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:lime_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Title, rows, menu callback.
	event.player.openChestGUI(Text.of('Inventory check'), 2, menu => {
		menu.playerSlots = true
		let clicks = 0
		// Log the inventory slot, item and stack size for each click.
		menu.inventoryClicked = click => {
			// Read the stack without replacing it.
			const stack = click.item
			clicks++
			console.info('RESULT menuread.slot ' + [click.index, stack.id, stack.getCount()].join('/'))
		}
		// Report how many inventory clicks occurred before closing.
		menu.closed = () => console.info('RESULT menuread.total ' + clicks)
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Inventory check')` with `Text.of('Inventory check').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Setting `playerSlots` to true sends inventory clicks to `inventoryClicked`. The log shows the inventory index, item ID and stack size. The two chest rows do not count toward that index. On the server, menu slots 44 and 52 mapped to inventory slots 35 and 7. A click in the chest area did not increase the count. The `closed` callback logged a total of two. Read the clicked stack through `click.getItem()`. In a separate server check the player inventory was still empty inside `closed`. The original stacks were back in their slots when checked two server ticks later.
