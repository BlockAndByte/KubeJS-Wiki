---
title: "Set a player's respawn point"
topic_id: core.server.player-spawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-spawn.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The server listens for `start`, `finish`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-spawn.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('start', event => {
	const p = event.player

	p.creativeMode = true
	const c = p.isCreative()
	p.creativeMode = false
	console.info('CORE1201 mode ' + c + '/' + p.isCreative() + ' END')
	// Set a player's respawn point.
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

The assignment `player.spawnLocation = player.level.getBlock(2, 80, 3)` stored all three coordinates and enabled forced respawn. This check read back the setting without killing the player.
