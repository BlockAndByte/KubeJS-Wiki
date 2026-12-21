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

After joining, send `Client.player.sendData('start')` once from a client tick handler. Use the same method for `finish`, allowing each step to finish.

`kubejs/server_scripts/player-spawn.js`

Use a test player. The script changes game mode and spawn location and replaces the cursor stack. The finish message clears that stack without restoring the old settings.

## Syntax

`p.spawnLocation` accepts a block in the player’s level. The script reads the stored coordinates and forced flag.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('start', event => {
	// Identify the sender.
	const p = event.player

	p.creativeMode = true
	// Check Creative mode before switching back.
	const c = p.isCreative()
	p.creativeMode = false
	console.info('mode ' + c + '/' + p.isCreative())
	// Set a player's respawn point.
	p.spawnLocation = p.level.getBlock(2, 80, 3)
	// Read the new spawn block.
	const b = p.spawnLocation
	console.info(
		'respawn ' + [b.x, b.y, b.z, p.isRespawnForced()].join('/')
	)
	// Build a stack from the item and the requested count.
	p.mouseItem = Item.of('minecraft:stick', 3)
	p.sendInventoryUpdate()
	console.info(
		'cursor ' +
			p.mouseItem.id +
			'/' +
			p.mouseItem.count +
			'/' +
			(p.openInventory === p.containerMenu)
	)
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('finish', event => {
	// Clear the cursor for the sender.
	const p = event.player
	p.mouseItem = Item.empty

	console.info(
		'clear ' + p.mouseItem.isEmpty() + '/' + p.getInventory().isEmpty()
	)
})
```

## What it does

The assignment `player.spawnLocation = player.level.getBlock(2, 80, 3)` stored all three coordinates and enabled forced respawn. This check read back the setting without killing the player.
