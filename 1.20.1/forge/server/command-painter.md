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

The server listens for `paint`, `erase`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-painter.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('paint', event => {
	const add = event.server.runCommandSilent(
		'kjs painter @p {orchard:{type:"text",text:"Harvest",x:11,y:17}}'
	)
	console.info('CORE1201 add ' + add + ' END')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('erase', event => {
	const remove = event.server.runCommandSilent('kjs painter @p {orchard:{remove:1b}}')
	console.info('CORE1201 remove ' + remove + ' END')
})
```

## What it does

`/kjs painter @p {orchard:{type:"text",text:"Harvest",x:11,y:17}}` created a client object named orchard at x = 11 and y = 17. `/kjs painter @p {orchard:{remove:1b}}` removed it.
