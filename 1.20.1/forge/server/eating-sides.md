---
title: "Choose where to listen for eating"
topic_id: core.server.eating-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.eating-sides.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

The server listens for `give`, `check`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/eating-sides.js`

```javascript
// Choose where to listen for eating.
let clicks = 0,
	eats = 0
// Pass the event filter and callback.
ItemEvents.rightClicked('minecraft:apple', event => clicks++)
// Pass the event filter and callback.
ItemEvents.foodEaten('minecraft:apple', event => eats++)
// Pass the message channel and handler.
NetworkEvents.dataReceived('give', event => {
	const p = event.player

	event.server.runCommandSilent('gamerule doMobSpawning false')
	event.server.runCommandSilent('difficulty normal')
	p.foodData.foodLevel = 10
	// Pass the hand and item stack.
	p.setItemInHand(
		Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND,
		// Pass the item and count or data.
		Item.of('minecraft:apple', 2)
	)
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('check', event => {
	const p = event.player
	console.info(
		'CORE1201 server ' +
			[clicks > 0, eats, p.mainHandItem.count, p.foodData.foodLevel].join('/') +
			' END'
	)
})
```

## What it does

A player used an apple with 10 hunger points and two apples in hand. `ItemEvents.rightClicked` and `ItemEvents.foodEaten` reached both sides, with one completed eating callback per side. Both sides ended at 14 hunger points with one apple. Apply shared inventory changes on the server to avoid counting the same action twice.
