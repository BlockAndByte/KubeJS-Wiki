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

The server listens for `request`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/receive-data.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('request', event => {
	const p = event.player
	console.info('CORE1201 received ' + event.data.getString('message') + ' END')

	// Pass the message channel and payload.
	p.sendData('reply', { message: 'pong' })
})
```

## What it does

The client sent `request` with a message of `ping`. A server listener filtered to that channel read it with `event.data.getString('message')`. The server used `event.player.sendData('reply', {message: 'pong'})` and the client received `pong`. A constructed event preserved the player, the channel name and a numeric field with value 3.
