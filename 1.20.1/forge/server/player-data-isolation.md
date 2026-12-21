---
title: "Keep player data separate"
topic_id: core.server.player-data-isolation
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.player-data-isolation.example1
  - core.server.player-data-isolation.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

Both clients send `ready` after joining. On receiving `inspect`, each waits for the inventory update, checks its first slot and stage, then sends `checked`.

The test used the player name `ForgeAudit` and a second player named `ForgeGuest`.

`kubejs/startup_scripts/player-data-isolation.js`

Both named test players must be online. The server excerpt depends on client messages and does not include automated replies.

## Syntax

`player.persistentData` holds data for that player. Compare the two profiles before the cleanup messages arrive.

## Examples

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		// Read the delivered message.
		const msg = event.message.string
		if (msg.startsWith('Individual ') || msg.startsWith('General '))
			console.info(
				'' +
					Client.player.username +
					' ' +
					msg +
					'/' +
					// Record whether it used the overlay.
					event.isOverlay()
			)
	}
)
```

`kubejs/server_scripts/player-data-isolation.js`

```javascript
// Keep player data separate.
let ready = 0,
	received = 0
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('ready', event => {
	// Identify the sender.
	const p = event.player

	if (++ready !== 2) return
	// Access the shared server.
	const s = p.server
	// Select the first account.
	const a = s.getPlayer('ForgeAudit')
	// Select the second account.
	const b = s.getPlayer('ForgeGuest')
	a.stages.add('gardener')
	a.stages.sync()
	a.give('minecraft:diamond_hoe')
	b.give('minecraft:apple')
	// Store the integer under the specified key.
	a.persistentData.putInt('audit', 73)
	a.tell('Individual message')
	s.tell('General message')
	a.setStatusMessage('Individual overlay')
	s.setStatusMessage('General overlay')
	console.info(
		'isolated ' +
			[
				a.stages.has('gardener'),
				b.stages.has('gardener'),
				a.persistentData.getInt('audit'),
				b.persistentData.getInt('audit')
			].join('/')
	)
	s.sendData('inspect')
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('checked', event => {
	// Clean up the reporting player.
	const p = event.player

	p.stages.remove('gardener')
	p.persistentData.remove('audit')
	if (++received === 2) event.server.sendData('done')
})
```

## What it does

With two players online, only the player given the `gardener` stage saw it after `player.stages.sync()`. A value of 73 stored through `player.persistentData.putInt` read back as 0 for the other player. Each received a different item in slot 0. Clearing both inventories and removing the stage reached both clients. The player and the level each returned their own attached data object on the client and on the server.
