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

The server listens for `nextlife`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/packet-channel.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('nextlife', event => {
	console.info('CORE1201 channel ' + event.channel + ' END')
})
```

## What it does

The string in `event.channel` matched the nextlife channel sent by the test client.
