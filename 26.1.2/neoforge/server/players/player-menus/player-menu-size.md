---
title: Set inventory menu dimensions
topic_id: core.server.player-menu-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-size.example
section: Server scripts
related:
  - core.server.player-menu-click-position
  - core.server.player-menu-refresh
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a blue terracotta with your main hand. Read the result in the server log.

## Syntax

`player.openInventoryGUI(inventory, title, width, height)` takes columns before rows. The dimensions here exclude the player inventory.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:blue_terracotta'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.openInventoryGUI(inventory, Text.of('Garden'), 9, 2)` Inventory, title, columns, rows.

## Example

```javascript
// Match minecraft:blue_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:blue_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Load the SimpleContainer Java class.
	const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Create the inventory object used below.
	const inventory = new Container['(int)'](18)
	// Inventory, title, columns, rows.
	player.openInventoryGUI(inventory, Text.of('Garden'), 9, 2)
	console.info('player-menu-size ' + player.containerMenu.slots.size())
})
```

## What it does

A width of 9 and height of 2 opened a 54-slot menu including 36 player slots. The explicit `(int)` constructor selects the container size overload.

## Issues

> With a plain numeric constructor argument, Rhino tried to convert the number to an item stack. Use the explicit signature in the example.
