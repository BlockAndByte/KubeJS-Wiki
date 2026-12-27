---
title: Close a server menu
topic_id: core.server.player-menu-dismiss
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-dismiss.example
section: Server scripts
related:
  - core.server.player-menu-change-rows
  - core.server.player-menu-lookup
  - core.server.player-menu-slot
  - core.server.player-menu-inventory-clicks
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a cobblestone with your main hand. Read the result in the server log.

## Syntax

`player.closeMenu()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cobblestone'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.closeMenu()` closes the active menu. Compare the current menu with `player.inventoryMenu` afterward.

## Example

```javascript
// Match minecraft:cobblestone, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:cobblestone', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {})
	// Read opened for use below.
	const opened = player.containerMenu !== player.inventoryMenu
	player.closeMenu()
	console.info(
		'player-menu-dismiss ' + (opened + ' / ' + (player.containerMenu === player.inventoryMenu))
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Opens a one-row chest menu, then closes it. The server switched back to the player inventory menu.
