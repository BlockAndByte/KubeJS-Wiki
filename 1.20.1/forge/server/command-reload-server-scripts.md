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

From the client, send `Client.player.sendData('read')` once before and once after `/kjs reload server_scripts`.

`kubejs/server_scripts/command-reload-server-scripts.js`

## Syntax

`/kjs reload server_scripts` reruns server scripts. Use `/reload` to rebuild recipes.

## Example

```javascript
// Reload server scripts without reloading recipes.
global.serverPass = (global.serverPass || 0) + 1
// Count recipe callback executions separately.
ServerEvents.recipes(event => {
	global.recipePass = (global.recipePass || 0) + 1
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('read', event => {
	console.info(
		'passes ' +
			[
				Number(global.serverPass),
				Number(global.recipePass),
				event.server.recipeManager
					.byKey(Utils.id('minecraft:diamond_hoe'))
					.isPresent()
			].join('/')
	)
})
```

## What it does

`/kjs reload server_scripts` ran the server script again. The recipe callback count stayed at one and the vanilla diamond hoe remained available. Use `/reload` to apply recipe and other data changes.
