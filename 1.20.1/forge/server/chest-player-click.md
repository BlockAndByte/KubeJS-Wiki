---
title: "Handle a click in the player inventory"
topic_id: core.server.chest-player-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-player-click.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

The server listens for `open`, `close`, `clear`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chest-player-click.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player
	const inv = p.getInventory()

	// Pass the item and count or data.
	inv.setItem(4, Item.of('minecraft:stick', 2))
	// Handle a click in the player inventory.
	p.openChestGUI('Tools', 1, gui => {
		gui.playerSlots = true
		gui.inventoryClicked = e => {
			console.info(
				'CORE1201 click ' +
					[e.index, e.type, e.button, e.item.id, e.item.count].join('/') +
					' END'
			)
			e.item = Item.of('minecraft:diamond_hoe')
		}
		gui.closed = () =>
			console.info(
				'CORE1201 close ' +
					[gui.rows, gui.capturedInventory.getItem(4).id].join('/') +
					' END'
			)
	})
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
// Pass the message channel and handler.
NetworkEvents.dataReceived('clear', event => {
	const inv = event.player.getInventory()
	console.info(
		'CORE1201 restored ' +
			[
				inv.getItem(4).id,
				inv.getItem(4).count,
				inv.countItem(Item.of('minecraft:diamond_hoe').item)
			].join('/') +
			' END'
	)
})
```

## What it does

With playerSlots enabled, a right-click on menu slot 40 reached inventoryClicked as player slot 4 with button 1. Setting the event item to a diamond hoe changed the captured inventory. Closing the menu restored the two original sticks and left no hoe in the player inventory.
