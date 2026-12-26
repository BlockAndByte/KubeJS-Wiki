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

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'try'` | The message name that the sender and receiver must share. |
| `callback` | `e => { … }` | Handles a message on the named channel. |

`e.data.getBoolean(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'cancel'` | Key of the stored field to read. |

## Example

```javascript
// Stop later packet listeners.
let block = true
let events = []
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('try', e => {
	block = e.data.getBoolean('cancel')
	events.push('packet')
	// Identify the sender.
	const p = e.player

	// Read the server receiving the packet.
	const s = e.server

	if (block) e.cancel()
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('try', e => events.push('next'))
```

## What it does

Cancel NetworkEvents.dataReceived in the first server listener to skip the next listener on the same channel. The uncanceled packet reached both.
