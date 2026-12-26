---
title: "Fill a range of menu slots"
topic_id: core.server.gui-slots
kind: guide
folders:
  - server_scripts
examples:
  - core.server.gui-slots.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('open')` once from a client tick handler. Inspect the open menu, send `close` and then send `done`.

`kubejs/server_scripts/gui-slots.js`

Use a fresh test player with an empty inventory. This overwrites slot 4, captures the entire inventory, restores only that slot and later grants and revokes the story root.

## Syntax

`gui.slot(x, y, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | X coordinate. |
| `y` | `0` | Y coordinate. |
| `callback` | `slot => { … }` | Configures the selected slot and its interaction handlers. |

`gui.slot(x1, y1, x2, y2, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x1` | `1` | Coordinates of the first corner of the slot. |
| `y1` | `0` | Coordinates of the first corner of the slot. |
| `x2` | `2` | Coordinates of the opposite corner of the slot. |
| `y2` | `0` | Coordinates of the opposite corner of the slot. |
| `callback` | `slot => { … }` | Configures the selected slot and its interaction handlers. |

`gui.slot(x, y, callback)` addresses a single slot. The five-argument form supplies two corners before the callback.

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
	// Fill a range of menu slots.
	inv.setItem(4, captured.getItem(4).copy())
	// Fill a range of menu slots.
	p.openChestGUI('Test chest', 2, gui => {
		// Fill a range of menu slots.
		gui.slot(0, 0, slot => slot.setItem(Item.of('minecraft:apple')))
		// Fill a range of menu slots.
		gui.slot(1, 0, 2, 0, slot => slot.setItem(Item.of('minecraft:stick')))
		// Fill a range of menu slots.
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

Use `gui.slot` with x, y and a callback to change one slot. For a rectangle, supply the two corners before the callback. The range from (1, 0) to (2, 0) put sticks in both slots. The slot at (1, 1) had index 10.
