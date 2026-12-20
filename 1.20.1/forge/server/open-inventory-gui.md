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

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('open', event => {
	const p = event.player

	const grid = p.craftingGrid
	console.info(
		'grid ' + grid.width + '/' + grid.height + '/' + grid.slots
	)
	// Open an inventory with a custom title.
	const b = p.level.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	const inventory = b.inventory
	// Choose a slot, then build its stack from the item ID and count.
	inventory.setStackInSlot(0, Item.of('minecraft:apple', 4))
	// Open an inventory with a custom title.
	p.openInventoryGUI(inventory, Text.of('Fruit'))
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => {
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

## What it does

Calling `player.openInventoryGUI(inventory, Text.of('Fruit'))` with the inventory of a single chest exposed 63 slots including the player's inventory. Slot zero showed four apples and the chest retained them after the menu closed.
