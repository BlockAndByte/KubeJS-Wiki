---
title: "Reload server scripts without reloading recipes"
topic_id: core.server.command-reload-server-scripts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-reload-server-scripts.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The server listens for `read`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-reload-server-scripts.js`

```javascript
// Reload server scripts without reloading recipes.
global.serverPass = (global.serverPass || 0) + 1
ServerEvents.recipes(event => {
	global.recipePass = (global.recipePass || 0) + 1
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('read', event => {
	console.info(
		'CORE1201 passes ' +
			[
				Number(global.serverPass),
				Number(global.recipePass),
				event.server.recipeManager
					.byKey(Utils.id('minecraft:diamond_hoe'))
					.isPresent()
			].join('/') +
			' END'
	)
})
```

## What it does

`/kjs reload server_scripts` ran the server script again. The recipe callback count stayed at one and the vanilla diamond hoe remained available. Use `/reload` to apply recipe and other data changes.
