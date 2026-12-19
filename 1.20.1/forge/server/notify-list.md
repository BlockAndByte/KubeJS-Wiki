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

The server listens for `listtest`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/notify-list.js`

```javascript
// Pass the event filter and callback.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		const msg = event.message.string
		if (msg.startsWith('Group ') || msg.startsWith('Local '))
			console.info('CORE1201 system ' + msg + '/' + event.isOverlay() + ' END')
	}
)
```

`kubejs/server_scripts/notify-list.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('listtest', event => {
	const list = event.server.players
	list.tell('Group check')
	list.setStatusMessage('Group status')
	console.info(
		'CORE1201 players ' + [list.size(), event.player.username].join('/') + ' END'
	)
})
```

## What it does

With one connected player, `event.server.players.tell('Group check')` delivered chat and `event.server.players.setStatusMessage('Group status')` delivered an overlay.
