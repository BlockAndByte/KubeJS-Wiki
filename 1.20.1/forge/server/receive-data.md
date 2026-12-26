---
title: "Reply to a client message"
topic_id: core.server.receive-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.receive-data.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('request',{message:'ping'})` once from a client tick handler.

`kubejs/server_scripts/receive-data.js`

## Syntax

`p.sendData(channel, payload)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'reply'` | Channel name used by the receiving listener. |
| `payload` | `{ message: 'pong' }` | Data delivered to the receiver. |

`p.sendData(channel, payload)` replies to the sender. Read the incoming message in the separate `request` listener.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('request', event => {
	// Reply to the sender.
	const p = event.player
	console.info('received ' + event.data.getString('message'))

	// Pass the message channel and payload.
	p.sendData('reply', { message: 'pong' })
})
```

## What it does

The client sent `request` with a message of `ping`. A server listener filtered to that channel read it with `event.data.getString('message')`. The server used `event.player.sendData('reply', {message: 'pong'})` and the client received `pong`. A constructed event preserved the player, the channel name and a numeric field with value 3.
