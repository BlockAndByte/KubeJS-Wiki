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

After joining, send `Client.player.sendData('open')` once from a client tick handler. Inspect the open menu, send `close` and then send `done`.

`kubejs/server_scripts/capture-inventory.js`

Use a fresh test player with an empty inventory. This overwrites slot 4, captures the entire inventory, restores only that slot and later grants and revokes the story root.

## Syntax

`p.captureInventory(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Controls how inventory capture handles the original items. With false the tested items were removed and returned in the snapshot. |

`p.captureInventory(false)` moves the contents out of the player inventory. The script manually copies back just one slot.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('open', event => {
	// Identify the sender.
	const p = event.player
	// Use the player inventory.
	const inv = p.getInventory()

	// Choose a slot, then build its stack from the item ID and count.
	inv.setItem(4, Item.of('minecraft:diamond', 3))
	// Capture the inventory without automatic restoration.
	const captured = p.captureInventory(false)
	console.info(
		'capture ' + captured.getItem(4).count + '/' + inv.isEmpty()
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
		console.info('index ' + gui.getSlot(1, 1).index)
	})
	console.info('hidden ' + inv.getItem(4).isEmpty())
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('done', event => {
	// Recheck the player after closing.
	const p = event.player
	console.info(
		'restored ' +
			p.getInventory().getItem(4).id +
			'/' +
			p.getInventory().getItem(4).count
	)

	// Select the story root.
	const id = 'minecraft:story/root'
	p.unlockAdvancement(id)
	// Check completion before revoking.
	const granted = p.isAdvancementDone(id)
	p.revokeAdvancement(id)
	console.info('progress ' + granted + '/' + p.isAdvancementDone(id))
})
```

## What it does

Calling `player.captureInventory(false)` removed three diamonds from slot four and returned them in the same slot of a separate container. Save that return value before making other changes. Hotbar slots start at zero. With an empty inventory, setting `player.selectedSlot = 4` and calling `player.giveInHand('minecraft:diamond_hoe')` placed the hoe in slot 4. Both the inventory and the main hand reported the same item. Give permanent items on the server. In a client script, `giveInHand()` showed a diamond hoe and `give()` showed two sticks, but the server inventory stayed empty. Calling `sendInventoryUpdate()` did not remove the local copies in this test. A full broadcast from the server inventory menu cleared them. Calling `spawn()` on the connected client player kept the same player and did not create a second one.
