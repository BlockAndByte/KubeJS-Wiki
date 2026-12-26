---
title: "Change advancement progress"
topic_id: core.server.unlock-advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.unlock-advancement.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('open')` once from a client tick handler. Inspect the open menu, send `close` and then send `done`.

`kubejs/server_scripts/unlock-advancement.js`

Use a fresh test player with an empty inventory. This overwrites slot 4, captures the entire inventory, restores only that slot and later grants and revokes the story root.

## Syntax

`p.unlockAdvancement(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the advancement or milestone. |

`p.unlockAdvancement(id)` grants the story root. The script revokes it after checking completion.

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
	// Change advancement progress.
	inv.setItem(4, captured.getItem(4).copy())
	// Change advancement progress.
	p.openChestGUI('Test chest', 2, gui => {
		// Change advancement progress.
		gui.slot(0, 0, slot => slot.setItem(Item.of('minecraft:apple')))
		// Change advancement progress.
		gui.slot(1, 0, 2, 0, slot => slot.setItem(Item.of('minecraft:stick')))
		// Change advancement progress.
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

For the root story advancement, `player.unlockAdvancement(id)` made `player.isAdvancementDone(id)` true. Calling `player.revokeAdvancement(id)` returned it to false.
