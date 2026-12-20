---
title: "Set the item on the cursor"
topic_id: core.server.cursor-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cursor-stack.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The server listens for `start`, `finish`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cursor-stack.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('start', event => {
	const p = event.player

	p.creativeMode = true
	const c = p.isCreative()
	p.creativeMode = false
	console.info('CORE1201 mode ' + c + '/' + p.isCreative() + ' END')
	// Set the item on the cursor.
	p.spawnLocation = p.level.getBlock(2, 80, 3)
	const b = p.spawnLocation
	console.info(
		'CORE1201 respawn ' + [b.x, b.y, b.z, p.isRespawnForced()].join('/') + ' END'
	)
	// Pass the item and count or data.
	p.mouseItem = Item.of('minecraft:stick', 3)
	p.sendInventoryUpdate()
	console.info(
		'CORE1201 cursor ' +
			p.mouseItem.id +
			'/' +
			p.mouseItem.count +
			'/' +
			(p.openInventory === p.containerMenu) +
			' END'
	)
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('finish', event => {
	const p = event.player
	p.mouseItem = Item.empty

	console.info(
		'CORE1201 clear ' + p.mouseItem.isEmpty() + '/' + p.getInventory().isEmpty() + ' END'
	)
})
```

## What it does

With the player's own inventory menu active, assigning three sticks to `player.mouseItem` and calling `player.sendInventoryUpdate()` showed the same stack on the client. Assigning `Item.empty` cleared the cursor. Putting paper on the client cursor left the server cursor empty.
