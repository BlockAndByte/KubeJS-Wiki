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

The server listens for `ready`, `checked`. The matching sender must send these messages to trigger the callbacks.

The test used the player name `ForgeAudit` and a second player named `ForgeGuest`.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/player-data-isolation.js`

```javascript
// Pass the event filter and callback.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		const msg = event.message.string
		if (msg.startsWith('Individual ') || msg.startsWith('General '))
			console.info(
				'CORE1201 ' +
					Client.player.username +
					' ' +
					msg +
					'/' +
					event.isOverlay() +
					' END'
			)
	}
)
```

`kubejs/server_scripts/player-data-isolation.js`

```javascript
// Keep player data separate.
let ready = 0,
	received = 0
// Pass the message channel and handler.
NetworkEvents.dataReceived('ready', event => {
	const p = event.player

	if (++ready !== 2) return
	const s = p.server
	const a = s.getPlayer('ForgeAudit')
	const b = s.getPlayer('ForgeGuest')
	a.stages.add('gardener')
	a.stages.sync()
	a.give('minecraft:diamond_hoe')
	b.give('minecraft:apple')
	// Pass the key and integer value.
	a.persistentData.putInt('audit', 73)
	a.tell('Individual message')
	s.tell('General message')
	a.setStatusMessage('Individual overlay')
	s.setStatusMessage('General overlay')
	console.info(
		'CORE1201 isolated ' +
			[
				a.stages.has('gardener'),
				b.stages.has('gardener'),
				a.persistentData.getInt('audit'),
				b.persistentData.getInt('audit')
			].join('/') +
			' END'
	)
	s.sendData('inspect')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('checked', event => {
	const p = event.player

	p.stages.remove('gardener')
	p.persistentData.remove('audit')
	if (++received === 2) event.server.sendData('done')
})
```

## What it does

With two players online, only the player given the `gardener` stage saw it after `player.stages.sync()`. A value of 73 stored through `player.persistentData.putInt` read back as 0 for the other player. Each received a different item in slot 0. Clearing both inventories and removing the stage reached both clients. The player and the level each returned their own attached data object on the client and on the server.
