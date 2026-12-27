---
title: Read the position of a clicked menu slot
topic_id: core.server.player-menu-click-position
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-click-position.example
section: Server scripts
related:
  - core.server.player-menu
  - core.server.player-menu-refresh
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click blue concrete with your main hand. Right-click the diamond hoe in the seventh column of the second row.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:blue_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`click.slot` identifies the clicked slot inside the right-click callback. Read the updated item from its parent menu.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Use blue concrete to open a two-row chest menu.
// Match minecraft:blue_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:blue_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Title, rows, menu callback.
	event.player.openChestGUI(Text.of('Tool shelf'), 2, menu => {
		// Index, amount, simulate only.
		menu.slot(6, 1, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
			// Read the clicked slot and change its display item.
			slot.rightClicked = click => {
				// Get the slot that received the right click.
				const target = click.slot
				console.info('RESULT slotcoords.position ' + [target.x, target.y, target.index].join('/'))
				console.info('RESULT slotcoords.before ' + target.item.id)
				target.item = Item.of('minecraft:iron_hoe')
				// Column, row.
				console.info('RESULT slotcoords.after ' + target.gui.getSlot(6, 1).item.id)
			}
		})
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Tool shelf')` with `Text.of('Tool shelf').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The slot reports coordinates 6 and 1 and index 15. Counting starts at zero. A left click leaves the diamond hoe in place. A right click changes the menu item to an iron hoe without adding it to the player inventory.
