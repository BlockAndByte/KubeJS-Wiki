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

The server listens for `open`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/open-inventory-gui.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player

	const grid = p.craftingGrid
	console.info(
		'CORE1201 grid ' + grid.width + '/' + grid.height + '/' + grid.slots + ' END'
	)
	// Open an inventory with a custom title.
	const b = p.level.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	const inventory = b.inventory
	// Pass the item and count or data.
	inventory.setStackInSlot(0, Item.of('minecraft:apple', 4))
	// Open an inventory with a custom title.
	p.openInventoryGUI(inventory, Text.of('Fruit'))
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => {
	const p = event.player
	p.closeMenu()
	// Open an inventory with a custom title.
	const b = p.level.getBlock(1, 80, 1)
	console.info('CORE1201 saved ' + b.inventory.getStackInSlot(0).count + ' END')
	// Open an inventory with a custom title.
	b.inventory.setStackInSlot(0, Item.empty)
	b.set('minecraft:air')
})
```

## What it does

Calling `player.openInventoryGUI(inventory, Text.of('Fruit'))` with the inventory of a single chest exposed 63 slots including the player's inventory. Slot zero showed four apples and the chest retained them after the menu closed.
