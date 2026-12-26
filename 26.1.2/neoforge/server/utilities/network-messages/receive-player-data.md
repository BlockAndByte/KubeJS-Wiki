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
  - core.client.login
  - core.server.login
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.player.sendData(channel, payload)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'example:hello'` | Channel name used by the receiving listener. |
| `payload` | `{ number: 42 }` | Data delivered to the receiver. |

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'example:hello'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

`event.data.getIntOr(key, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'number'` | Key to look up before using the fallback. |
| `fallback` | `0` | Value used when the requested entry is missing. |

`ClientEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.loggedIn` fires. |

Install both files before joining. Match the channel in `sendData(channel, payload)` and `NetworkEvents.dataReceived(channel, callback)`. Treat the payload as player-supplied input.

`event.data.getIntOr('number', 0)` Key, fallback.

`event.player.sendData('example:hello', { number: 42 })` ID, payload.

## Examples

```javascript
// Handle NetworkEvents.dataReceived with the callback below.
// ID, message handler.
NetworkEvents.dataReceived('example:hello', event => {
	console.info(
		'HELLO ' +
			event.entity.name.string +
			' ' +
			event.channel +
			' ' +
			// Key, fallback.
			event.data.getIntOr('number', 0)
	)
})
```

## What it does

Reads the sender, channel and integer from the received payload. The server logged the player’s name, `example:hello` and `42`. Treat these fields as client input.

## Send the message

Put the following listener in [`kubejs/client_scripts/`](../../../client/index.md). It sends once when the client joins.

```javascript
// Run this handler when a player logs in.
// ID, payload.
ClientEvents.loggedIn(event => event.player.sendData('example:hello', { number: 42 }))
```
