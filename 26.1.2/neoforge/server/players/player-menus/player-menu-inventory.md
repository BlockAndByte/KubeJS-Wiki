---
title: Open an inventory menu
topic_id: core.server.player-menu-inventory
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-inventory.example
section: Server scripts
related:
  - core.server.player-chest
  - core.server.player-menu-rows
  - core.server.player-menu
  - core.server.player-menu-click-position
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a white terracotta with your main hand. Read the result in the server log.

## Syntax

`player.openInventoryGUI(inventory, title)` uses the supplied container to determine the number of rows.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:white_terracotta'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.openInventoryGUI(inventory, Text.of('Garden'))` Inventory, title.

## Example

```javascript
// Match minecraft:white_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:white_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Load the SimpleContainer Java class.
	const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Create the inventory object used below.
	const inventory = new Container['(int)'](9)
	// Inventory, title.
	player.openInventoryGUI(inventory, Text.of('Garden'))
	console.info('player-menu-inventory ' + player.containerMenu.slots.size())
})
```

## What it does

With a nine-slot container the server opened a menu with 45 slots, including 36 player slots. The explicit `(int)` constructor selects the container size overload.

## Choose a menu size

| Call | Result with an 18-slot container |
| --- | --- |
| `openInventoryGUI(inventory, title)` | Opened two rows with 54 total slots. |
| `openInventoryGUI(inventory, title, 9)` | Inferred two rows and exposed container slot 17. |
| `openInventoryGUI(inventory, title, 9, 2)` | Opened two rows with 54 total slots. |
| `openInventoryGUI(inventory, title, 9, 1)` | Opened one row with 45 total slots. |

Use a positive width and match the grid to the number of slots you intend to expose. With this container, a nine-by-three request was rejected and a width of zero raised an arithmetic error. The checks covered the server menu and slots.

## Issues

> With a plain numeric constructor argument, Rhino tried to convert the number to an item stack. Use the explicit signature in the example.
