---
title: "Capture a player inventory"
topic_id: core.server.capture-inventory
kind: guide
folders:
  - server_scripts
examples:
  - core.server.capture-inventory.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

The server listens for `open`, `close`, `done`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/capture-inventory.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player
	const inv = p.getInventory()

	// Pass the item and count or data.
	inv.setItem(4, Item.of('minecraft:diamond', 3))
	const captured = p.captureInventory(false)
	console.info(
		'CORE1201 capture ' + captured.getItem(4).count + '/' + inv.isEmpty() + ' END'
	)
	// Capture a player inventory.
	inv.setItem(4, captured.getItem(4).copy())
	// Capture a player inventory.
	p.openChestGUI('Test chest', 2, gui => {
		// Capture a player inventory.
		gui.slot(0, 0, slot => slot.setItem(Item.of('minecraft:apple')))
		// Capture a player inventory.
		gui.slot(1, 0, 2, 0, slot => slot.setItem(Item.of('minecraft:stick')))
		// Capture a player inventory.
		console.info('CORE1201 index ' + gui.getSlot(1, 1).index + ' END')
	})
	console.info('CORE1201 hidden ' + inv.getItem(4).isEmpty() + ' END')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
// Pass the message channel and handler.
NetworkEvents.dataReceived('done', event => {
	const p = event.player
	console.info(
		'CORE1201 restored ' +
			p.getInventory().getItem(4).id +
			'/' +
			p.getInventory().getItem(4).count +
			' END'
	)

	const id = 'minecraft:story/root'
	p.unlockAdvancement(id)
	const granted = p.isAdvancementDone(id)
	p.revokeAdvancement(id)
	console.info('CORE1201 progress ' + granted + '/' + p.isAdvancementDone(id) + ' END')
})
```

## What it does

Calling `player.captureInventory(false)` removed three diamonds from slot four and returned them in the same slot of a separate container. Save that return value before making other changes. Hotbar slots start at zero. With an empty inventory, setting `player.selectedSlot = 4` and calling `player.giveInHand('minecraft:diamond_hoe')` placed the hoe in slot 4. Both the inventory and the main hand reported the same item. Give permanent items on the server. In a client script, `giveInHand()` showed a diamond hoe and `give()` showed two sticks, but the server inventory stayed empty. Calling `sendInventoryUpdate()` did not remove the local copies in this test. A full broadcast from the server inventory menu cleared them. Calling `spawn()` on the connected client player kept the same player and did not create a second one.
