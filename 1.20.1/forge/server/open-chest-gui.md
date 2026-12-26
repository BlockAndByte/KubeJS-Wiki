---
title: "Open a custom chest menu"
topic_id: core.server.open-chest-gui
kind: guide
folders:
  - server_scripts
examples:
  - core.server.open-chest-gui.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('open')` once from a client tick handler. Inspect the open menu, send `close` and then send `done`.

`kubejs/server_scripts/open-chest-gui.js`

Use a fresh test player with an empty inventory. This overwrites slot 4, captures the entire inventory, restores only that slot and later grants and revokes the story root.

## Syntax

`p.openChestGUI(title, rows, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Test chest'` | Title displayed to the player. |
| `rows` | `2` | Number of slot rows in the inventory. |
| `callback` | `gui => { … }` | Configures the slots in the chest menu. |

`p.openChestGUI(title, rows, callback)` configures the title and row count before passing the menu to the callback.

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
	// Open a custom chest menu.
	inv.setItem(4, captured.getItem(4).copy())
	// Open a custom chest menu.
	p.openChestGUI('Test chest', 2, gui => {
		// Open a custom chest menu.
		gui.slot(0, 0, slot => slot.setItem(Item.of('minecraft:apple')))
		// Open a custom chest menu.
		gui.slot(1, 0, 2, 0, slot => slot.setItem(Item.of('minecraft:stick')))
		// Open a custom chest menu.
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

The three arguments to `openChestGUI` are the title, row count and setup callback. A two-row menu had 54 slots including the player's inventory. Closing the menu restored the three diamonds to slot four.
