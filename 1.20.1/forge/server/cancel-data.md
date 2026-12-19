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

The server listens for `try`. The matching sender must send the message to trigger the callbacks.

`kubejs/server_scripts/cancel-data.js`

```javascript
// Stop later packet listeners.
let block = true
let events = []
// Pass the message channel and handler.
NetworkEvents.dataReceived('try', e => {
	block = e.data.getBoolean('cancel')
	events.push('packet')
	const p = e.player

	const s = e.server

	if (block) e.cancel()
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('try', e => events.push('next'))
```

## What it does

Cancel NetworkEvents.dataReceived in the first server listener to skip the next listener on the same channel. The uncanceled packet reached both.
