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

The server listens for `open`, `close`, `done`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/open-chest-gui.js`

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
	// Open a custom chest menu.
	inv.setItem(4, captured.getItem(4).copy())
	// Open a custom chest menu.
	p.openChestGUI('Test chest', 2, gui => {
		// Open a custom chest menu.
		gui.slot(0, 0, slot => slot.setItem(Item.of('minecraft:apple')))
		// Open a custom chest menu.
		gui.slot(1, 0, 2, 0, slot => slot.setItem(Item.of('minecraft:stick')))
		// Open a custom chest menu.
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

The three arguments to `openChestGUI` are the title, row count and setup callback. A two-row menu had 54 slots including the player's inventory. Closing the menu restored the three diamonds to slot four.
