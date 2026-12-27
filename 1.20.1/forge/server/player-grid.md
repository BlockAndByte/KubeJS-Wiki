---
title: "Read the player's personal crafting grid"
topic_id: core.server.player-grid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-grid.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('open')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/player-grid.js`

Reserve (1, 80, 1) in the player’s dimension. The open handler places a chest and the close handler removes it after logging its contents.

## Syntax

`p.craftingGrid` exposes the personal crafting area. The example reads it before opening a separate chest.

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
	// Read the player's personal crafting grid.
	const b = p.level.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	// Access the new chest inventory.
	const inventory = b.inventory
	// Choose a slot, then build its stack from the item ID and count.
	inventory.setStackInSlot(0, Item.of('minecraft:apple', 4))
	// Read the player's personal crafting grid.
	p.openInventoryGUI(inventory, Text.of('Fruit'))
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => {
	// Close the menu for the sender.
	const p = event.player
	p.closeMenu()
	// Read the player's personal crafting grid.
	const b = p.level.getBlock(1, 80, 1)
	console.info('saved ' + b.inventory.getStackInSlot(0).count)
	// Read the player's personal crafting grid.
	b.inventory.setStackInSlot(0, Item.empty)
	b.set('minecraft:air')
})
```

For bold gold text with italics turned off, replace `Text.of('Fruit')` with `Text.of('Fruit').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The properties `player.craftingGrid.width`, `height` and `slots` reported two columns, two rows and four slots for the personal grid. The client reported a two-by-two grid with four slots and the current player menu open.
