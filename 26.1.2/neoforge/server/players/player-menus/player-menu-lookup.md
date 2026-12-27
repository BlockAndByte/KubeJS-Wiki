---
title: Choose a chest menu slot by position
topic_id: core.server.player-menu-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-lookup.example
section: Server scripts
related:
  - core.server.player-menu-button
  - core.server.player-menu-change-rows
  - core.server.player-menu-dismiss
  - core.server.player-menu-slot
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a green terracotta with your main hand. Read the result in the server log.

## Syntax

`menu.getSlot(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `2` | Horizontal slot index, starting at zero. |
| `row` | `1` | Vertical slot index, starting at zero. |

`player.containerMenu.getSlot(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `11` | Index of the slot to inspect. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:green_terracotta'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`menu.getSlot(column, row)` takes two zero-based coordinates. In a nine-column grid, the index is `9 * row + column`.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:green_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:green_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 2, menu => {
		// Column, row.
		menu.getSlot(2, 1).item = Item.of('minecraft:diamond_hoe')
	})
	console.info('player-menu-lookup ' + player.containerMenu.getSlot(11).item.id)
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Column 2 and row 1 select index 11. The server read back the diamond hoe there.
