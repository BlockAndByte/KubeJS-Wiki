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

After joining, send `Client.player.sendData('messages')` once from a client tick handler.

`kubejs/startup_scripts/player-lookup.js`

## Syntax

`server.getPlayer(name)` returns an online player or null. Check the UUID when comparing identities.

## Examples

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		// Read the delivered message.
		const msg = event.message.string
		if (msg.startsWith('Personal ') || msg.startsWith('Broadcast '))
			console.info('system ' + msg + '/' + event.isOverlay())
	}
)
```

`kubejs/server_scripts/player-lookup.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('messages', event => {
	// Select the sender.
	const p = event.player
	// Read the active server.
	const s = p.server

	console.info(
		'lookup ' +
			[
				s.getPlayer(p.username).uuid.equals(p.uuid),
				s.getPlayer('NoSuchAudit') == null,
				p.getProfile().name
			].join('/')
	)
	p.tell('Personal check')
	s.tell('Broadcast check')
	p.setStatusMessage('Personal overlay')
	s.setStatusMessage('Broadcast overlay')
})
```

## What it does

Calling `server.getPlayer(player.username)` returned the same UUID as the sender. An unknown name returned null. The player’s profile name matched the plain text of their name and display name on both sides. A player without a scoreboard team returned an empty `teamId`. On the local client, the player supplied a stats object, stages, an inventory listener and a positive reach value. The player’s `server` reference was null.
