---
title: "Send a status message"
topic_id: core.server.status-message
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.status-message.example1
  - core.server.status-message.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('messages')` once from a client tick handler.

`kubejs/startup_scripts/status-message.js`

## Syntax

`player.setStatusMessage(text)` targets the personal overlay. The server variant broadcasts.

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

`kubejs/server_scripts/status-message.js`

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

Both `player.setStatusMessage('Personal overlay')` and `server.setStatusMessage('Broadcast overlay')` reached the connected client with the overlay flag on. Calling `setStatusMessage` on a list containing the player and three non-player entities sent one overlay to the player. No overlay reached the test client when only the item, frame and pig were addressed. The server level and the local client level both sent status messages that the client received as overlays.
