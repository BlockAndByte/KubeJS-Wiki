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

Both clients send `ready` after joining. Each records its own `personal` messages, then sends `report` with the accumulated values `own` and `all` after receiving `all_players`.

The test used the player name `ForgeAudit` and a second player named `ForgeGuest`.

`kubejs/server_scripts/send-data-to-all.js`

Both named test players must be online. The server excerpt depends on client messages and does not include automated replies.

## Syntax

`first.sendData(channel, payload)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'personal'` | Channel name used by the receiving listener. |
| `payload` | `{ value: 47 }` | Data delivered to the receiver. |

`s.sendData(channel, payload)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'all_players'` | Channel name used by the receiving listener. |
| `payload` | `{ value: 14 }` | Data delivered to the receiver. |

`event.server.sendData(sendData)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `sendData` | `'finish'` | Message channel shared with the receiver. |

`server.sendData(channel, payload)` broadcasts to both clients. The report callback expects a separate reply from each.

## Example

```javascript
// Send data to every connected player.
let ready = 0
let replies = 0
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('ready', event => {
	if (++ready !== 2) return
	// Access the shared server.
	const s = event.server
	// Select the intended recipient.
	const first = s.getPlayer('ForgeAudit')
	// Select the comparison account.
	const other = s.getPlayer('ForgeGuest')
	console.info(
		'pair ' +
			[s.players.size(), first !== other, first.username, other.username].join('/')
	)
	// Pass the message channel and payload.
	first.sendData('personal', { value: 47 })
	// Pass the message channel and payload.
	s.sendData('all_players', { value: 14 })
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('report', event => {
	console.info(
		'report ' +
			[event.player.username, event.data.getInt('own'), event.data.getInt('all')].join(
				'/'
			)
	)

	if (++replies === 2) event.server.sendData('finish')
})
```

## What it does

Calling `server.sendData('all_players', {value: 14})` delivered 14 once to each of two clients. Use a client-side `NetworkEvents.dataReceived` listener for that channel.
