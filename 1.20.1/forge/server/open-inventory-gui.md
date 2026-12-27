---
title: "Open an inventory with a custom title"
topic_id: core.server.open-inventory-gui
kind: guide
folders:
  - server_scripts
examples:
  - core.server.open-inventory-gui.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('open')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/open-inventory-gui.js`

Reserve (1, 80, 1) in the player’s dimension. The open handler places a chest and the close handler removes it after logging its contents.

## Syntax

`p.openInventoryGUI(inventory, title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inventory` | `inventory` | Inventory to display to the player. |
| `title` | `Text.of('Fruit')` | Title displayed to the player. |

`p.openInventoryGUI(inventory, title)` opens the supplied chest inventory using the given title.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('open', event => {
	// Identify the sender.
	const p = event.player

	// Read the personal crafting grid.
	const grid = p.craftingGrid
	console.info(
		'grid ' + grid.width + '/' + grid.height + '/' + grid.slots
	)
	// Open an inventory with a custom title.
	const b = p.level.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	// Access the new chest inventory.
	const inventory = b.inventory
	// Choose a slot, then build its stack from the item ID and count.
	inventory.setStackInSlot(0, Item.of('minecraft:apple', 4))
	// Open an inventory with a custom title.
	p.openInventoryGUI(inventory, Text.of('Fruit'))
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => {
	// Close the menu for the sender.
	const p = event.player
	p.closeMenu()
	// Open an inventory with a custom title.
	const b = p.level.getBlock(1, 80, 1)
	console.info('saved ' + b.inventory.getStackInSlot(0).count)
	// Open an inventory with a custom title.
	b.inventory.setStackInSlot(0, Item.empty)
	b.set('minecraft:air')
})
```

For bold gold text with italics turned off, replace `Text.of('Fruit')` with `Text.of('Fruit').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Calling `player.openInventoryGUI(inventory, Text.of('Fruit'))` with the inventory of a single chest exposed 63 slots including the player's inventory. Slot zero showed four apples and the chest retained them after the menu closed.
