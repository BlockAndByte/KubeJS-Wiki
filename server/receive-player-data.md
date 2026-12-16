---
layout: wiki
title: "Receive client data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle NetworkEvents.dataReceived with the callback below.
NetworkEvents.dataReceived('example:hello', event => {
	console.info(
		'HELLO ' +
			event.getEntity().getName().getString() +
			' ' +
			event.getChannel() +
			' ' +
			event.getData().getIntOr('number', 0)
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
