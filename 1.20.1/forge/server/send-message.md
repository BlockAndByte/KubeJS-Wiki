---
title: "Send a chat message"
topic_id: core.server.send-message
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.send-message.example1
  - core.server.send-message.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('messages')` once from a client tick handler.

`kubejs/startup_scripts/send-message.js`

## Syntax

`player.tell(text)` sends chat to one player. `server.tell(text)` sends the second message to everyone.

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

`kubejs/server_scripts/send-message.js`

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

The connected client received both `player.tell('Personal check')` and `server.tell('Broadcast check')` as chat messages with the overlay flag off. An entity list containing a player, a dropped item, an item frame and a pig delivered one chat message to the player. Messages addressed only to those three non-player entities did not reach the test client. The list’s name was `EntityList`, while its display name included the entries. The server, level and a pig all returned nonempty names and display names. With nobody online, only the server returned player-list text from `runCommand("list")`. With one player in the level, `level.tell()` delivered chat and both command methods returned 1 for `list`.
