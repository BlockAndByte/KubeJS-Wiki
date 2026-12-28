---
title: "Send a Painter object with a command"
topic_id: core.server.command-painter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-painter.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('paint')` once from a client tick handler. Wait for the drawing to appear before sending `erase`.

`kubejs/server_scripts/command-painter.js`

Test with one player. Each server command selects the player nearest the command source with `@p`. That player can differ from the message sender, and the erase command can select someone else if players move.

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'paint'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

`event.server.runCommandSilent(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'kjs painter @p {orchard:{type:"text",text:"Harvest",x:11,y:17}}'` | Command to run. |

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('paint', event => {
	// Display the text overlay.
	let add = event.server.runCommandSilent(
		'kjs painter @p {orchard:{type:"text",text:"Harvest",x:11,y:17}}'
	)
	console.info('add ' + add)
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('erase', event => {
	// Remove the overlay.
	let remove = event.server.runCommandSilent('kjs painter @p {orchard:{remove:1b}}')
	console.info('remove ' + remove)
})
```

## What it does

`/kjs painter @p {orchard:{type:"text",text:"Harvest",x:11,y:17}}` created a client object named orchard at x = 11 and y = 17. `/kjs painter @p {orchard:{remove:1b}}` removed it.
