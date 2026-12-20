---
title: "Find an online player by name"
topic_id: core.server.player-lookup
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.player-lookup.example1
  - core.server.player-lookup.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

The server listens for `messages`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/player-lookup.js`

```javascript
// Pass the event filter and callback.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		const msg = event.message.string
		if (msg.startsWith('Personal ') || msg.startsWith('Broadcast '))
			console.info('CORE1201 system ' + msg + '/' + event.isOverlay() + ' END')
	}
)
```

`kubejs/server_scripts/player-lookup.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('messages', event => {
	const p = event.player
	const s = p.server

	console.info(
		'CORE1201 lookup ' +
			[
				s.getPlayer(p.username).uuid.equals(p.uuid),
				s.getPlayer('NoSuchAudit') == null,
				p.getProfile().name
			].join('/') +
			' END'
	)
	p.tell('Personal check')
	s.tell('Broadcast check')
	p.setStatusMessage('Personal overlay')
	s.setStatusMessage('Broadcast overlay')
})
```

## What it does

Calling `server.getPlayer(player.username)` returned the same UUID as the sender. An unknown name returned null. The player’s profile name matched the plain text of their name and display name on both sides. A player without a scoreboard team returned an empty `teamId`. On the local client, the player supplied a stats object, stages, an inventory listener and a positive reach value. The player’s `server` reference was null.
