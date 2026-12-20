---
title: "Stop later packet listeners"
topic_id: core.server.cancel-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-data.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

From a client tick handler, send `Client.player.sendData('try', {cancel:true})` once. Send the same message with `cancel:false` 15 ticks later.

`kubejs/server_scripts/cancel-data.js`

```javascript
// Stop later packet listeners.
let block = true
let events = []
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('try', e => {
	block = e.data.getBoolean('cancel')
	events.push('packet')
	const p = e.player

	const s = e.server

	if (block) e.cancel()
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('try', e => events.push('next'))
```

## What it does

Cancel NetworkEvents.dataReceived in the first server listener to skip the next listener on the same channel. The uncanceled packet reached both.
