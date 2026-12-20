---
title: "Send a message to a player list"
topic_id: core.server.notify-list
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.notify-list.example1
  - core.server.notify-list.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('listtest')` once from a client tick handler.

`kubejs/startup_scripts/notify-list.js`

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		const msg = event.message.string
		if (msg.startsWith('Group ') || msg.startsWith('Local '))
			console.info('system ' + msg + '/' + event.isOverlay())
	}
)
```

`kubejs/server_scripts/notify-list.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('listtest', event => {
	const list = event.server.players
	list.tell('Group check')
	list.setStatusMessage('Group status')
	console.info(
		'players ' + [list.size(), event.player.username].join('/')
	)
})
```

## What it does

With one connected player, `event.server.players.tell('Group check')` delivered chat and `event.server.players.setStatusMessage('Group status')` delivered an overlay.
