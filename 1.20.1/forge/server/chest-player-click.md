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

After joining, send `Client.player.sendData('open')` once from a client tick handler. The test right-clicked slot 40, sent `close` and then sent `clear`.

`kubejs/server_scripts/chest-player-click.js`

## Syntax

`gui.inventoryClicked` receives inventory clicks when `gui.playerSlots` is enabled. The callback uses a player inventory index. The final `clear` message only logs the restored contents.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('open', event => {
	// Use the player who opened the menu.
	const p = event.player
	// Read the inventory before opening.
	const inv = p.getInventory()

	// Choose a slot, then build its stack from the item ID and count.
	inv.setItem(4, Item.of('minecraft:stick', 2))
	// Handle a click in the player inventory.
	p.openChestGUI('Tools', 1, gui => {
		gui.playerSlots = true
		gui.inventoryClicked = e => {
			console.info(
				'click ' +
					[e.index, e.type, e.button, e.item.id, e.item.count].join('/')
			)
			e.item = Item.of('minecraft:diamond_hoe')
		}
		gui.closed = () =>
			console.info(
				'close ' +
					[gui.rows, gui.capturedInventory.getItem(4).id].join('/')
			)
	})
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('clear', event => {
	// Inspect the inventory after closing.
	const inv = event.player.getInventory()
	console.info(
		'restored ' +
			[
				inv.getItem(4).id,
				inv.getItem(4).count,
				inv.countItem(Item.of('minecraft:diamond_hoe').item)
			].join('/')
	)
})
```

## What it does

With playerSlots enabled, a right-click on menu slot 40 reached inventoryClicked as player slot 4 with button 1. Setting the event item to a diamond hoe changed the captured inventory. Closing the menu restored the two original sticks and left no hoe in the player inventory.
