---
title: Receive client data
topic_id: core.server.receive-player-data
kind: guide
folders:
  - client_scripts
  - server_scripts
examples:
  - core.server.receive-player-data.example
section: Server scripts
related:
  - core.server.guide-access-level-server
  - core.server.guide-access-level-level
  - core.server.after-explosion
  - core.server.before-explosion
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle NetworkEvents.dataReceived with the callback below.
NetworkEvents.dataReceived('example:hello', event => {
	console.info(
		'HELLO ' +
			event.entity.name.string +
			' ' +
			event.channel +
			' ' +
			event.data.getIntOr('number', 0)
	)
})
```

## What it does

Reads the sender, channel and integer from the received payload. The server logged the player’s name, `example:hello` and `42`. Treat these fields as client input.

## Send the message

Put the following listener in [`kubejs/client_scripts/`](../client/index.md). It sends once when the client joins.

```javascript
// Run this handler when a player logs in.
ClientEvents.loggedIn(event => event.player.sendData('example:hello', { number: 42 }))
```
