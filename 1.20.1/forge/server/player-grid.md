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

The server listens for `open`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-grid.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player

	const grid = p.craftingGrid
	console.info(
		'CORE1201 grid ' + grid.width + '/' + grid.height + '/' + grid.slots + ' END'
	)
	// Read the player's personal crafting grid.
	const b = p.level.getBlock(1, 80, 1)
	b.set('minecraft:chest')
	const inventory = b.inventory
	// Pass the item and count or data.
	inventory.setStackInSlot(0, Item.of('minecraft:apple', 4))
	// Read the player's personal crafting grid.
	p.openInventoryGUI(inventory, Text.of('Fruit'))
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => {
	const p = event.player
	p.closeMenu()
	// Read the player's personal crafting grid.
	const b = p.level.getBlock(1, 80, 1)
	console.info('CORE1201 saved ' + b.inventory.getStackInSlot(0).count + ' END')
	// Read the player's personal crafting grid.
	b.inventory.setStackInSlot(0, Item.empty)
	b.set('minecraft:air')
})
```

## What it does

The properties `player.craftingGrid.width`, `height` and `slots` reported two columns, two rows and four slots for the personal grid. The client reported a two-by-two grid with four slots and the current player menu open.
