---
title: "Read a received packet's channel"
topic_id: core.server.packet-channel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.packet-channel.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The test sent `Start` in chat and called `Client.player.sendData('nextlife')` 50 ticks later.

`kubejs/server_scripts/packet-channel.js`

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'nextlife'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

The example reads `event.channel` from the callback parameter.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('nextlife', event => {
	console.info('channel ' + event.channel)
})
```

## What it does

The string in `event.channel` matched the nextlife channel sent by the test client.
