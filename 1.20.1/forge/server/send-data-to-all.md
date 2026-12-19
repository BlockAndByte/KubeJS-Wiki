---
title: "Send data to every connected player"
topic_id: core.server.send-data-to-all
kind: guide
folders:
  - server_scripts
examples:
  - core.server.send-data-to-all.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The server listens for `ready`, `report`. The matching sender must send these messages to trigger the callbacks.

The test used the player name `ForgeAudit` and a second player named `ForgeGuest`.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/send-data-to-all.js`

```javascript
// Send data to every connected player.
let ready = 0
let replies = 0
// Pass the message channel and handler.
NetworkEvents.dataReceived('ready', event => {
	if (++ready !== 2) return
	const s = event.server
	const first = s.getPlayer('ForgeAudit')
	const other = s.getPlayer('ForgeGuest')
	console.info(
		'CORE1201 pair ' +
			[s.players.size(), first !== other, first.username, other.username].join('/') +
			' END'
	)
	// Pass the message channel and payload.
	first.sendData('personal', { value: 47 })
	// Pass the message channel and payload.
	s.sendData('all_players', { value: 14 })
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('report', event => {
	console.info(
		'CORE1201 report ' +
			[event.player.username, event.data.getInt('own'), event.data.getInt('all')].join(
				'/'
			) +
			' END'
	)

	if (++replies === 2) event.server.sendData('finish')
})
```

## What it does

Calling `server.sendData('all_players', {value: 14})` delivered 14 once to each of two clients. Use a client-side `NetworkEvents.dataReceived` listener for that channel.
