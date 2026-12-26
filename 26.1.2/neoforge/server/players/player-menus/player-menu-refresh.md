---
title: Refresh a chest menu or open a new page
topic_id: core.server.player-menu-refresh
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-refresh.example
section: Server scripts
related:
  - core.server.player-menu
  - core.server.player-menu-click-position
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Run this example on its own. Right-click lime concrete with your main hand, left-click the first slot twice, then close the menu. Check the server log for `menurefresh.icon` and `menurefresh.closed`.

## Syntax

`player.openChestGUI(title, rows, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `Text.of(title)` | Title displayed to the player. |
| `rows` | `1` | Number of slot rows in the inventory. |
| `callback` | `menu => { … }` | Configures the slots in the chest menu. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lime_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.openChestGUI(title, rows, callback)` can reuse the open menu when its title and row count stay the same.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Open the first page from lime concrete.
// Match minecraft:lime_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:lime_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Keep the player for the next two clicks.
	const player = event.player
	// Choose the icon for each page.
	const icons = ['minecraft:wheat', 'minecraft:apple', 'minecraft:carrot']
	function show(page) {
		// Keep the title for the first refresh and change it for the last page.
		const title = page === 2 ? 'Harvest' : 'Garden'
		// Title, rows, menu callback.
		player.openChestGUI(Text.of(title), 1, menu => {
			// Index, amount, simulate only.
			menu.slot(0, 0, slot => {
				slot.item = Item.of(icons[page])
				if (page < 2) slot.leftClicked = click => show(page + 1)
			})
			menu.closed = () => console.info('RESULT menurefresh.closed ' + icons[page])
			// Column, row.
			console.info('RESULT menurefresh.icon ' + menu.getSlot(0, 0).item.id)
		})
	}
	show(0)
})
```

## What it does

The first click keeps the Garden title and one row. The server reuses the menu, changes wheat to an apple and replaces the click handler. The wheat page gets no close callback. The second click changes the title to Harvest and opens a different menu with a carrot. The apple page logs its close at that point. Closing Harvest logs the carrot.
