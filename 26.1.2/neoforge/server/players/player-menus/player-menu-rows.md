---
title: Open a two-row inventory
topic_id: core.server.player-menu-rows
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-rows.example
section: Server scripts
related:
  - core.planned.chest-screen-delivery
  - core.server.player-chest
  - core.server.player-menu-inventory
  - core.server.player-menu
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a red terracotta with your main hand. Read the result in the server log.

## Syntax

`player.openInventoryGUI(inventory, title, rows)` takes the row count last. Allow nine container slots per row.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:red_terracotta'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.openInventoryGUI(inventory, Text.of('Garden'), 2)` Inventory, title, rows.

## Example

```javascript
// Match minecraft:red_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:red_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Load the SimpleContainer Java class.
	const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Create the inventory object used below.
	const inventory = new Container['(int)'](18)
	// Inventory, title, rows.
	player.openInventoryGUI(inventory, Text.of('Garden'), 2)
	console.info('player-menu-rows ' + player.containerMenu.slots.size())
})
```

## What it does

The 18-slot container opened a menu with 54 slots including the player inventory. The explicit `(int)` constructor selects the container size overload.

## Issues

> With a plain numeric constructor argument, Rhino tried to convert the number to an item stack. Use the explicit signature in the example.
