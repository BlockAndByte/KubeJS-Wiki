---
title: "Open and close the inventory screen"
topic_id: core.client.current-screen
kind: guide
folders:
  - client_scripts
examples:
  - core.client.current-screen.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/current-screen.js`

```javascript
// Open and close the inventory screen.
let n = 0
ClientEvents.tick(event => {
	n++
	if (n === 30) {
		console.info(
			'CORE1201 screen ' +
				[
					Client.currentWorldName,
					Client.currentScreen == null,
					Platform.isClientEnvironment()
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 commands ' +
				[
					Client.runCommand('checkfirst'),
					Client.runCommandSilent('checksecond')
				].join('/') +
				' END'
		)
		var Screen = Java.loadClass(
			'net.minecraft.client.gui.screens.inventory.InventoryScreen'
		)
		Client.currentScreen = new Screen(Client.player)
	}
	if (n === 50) {
		console.info(
			'CORE1201 opened ' +
				[Client.currentScreen != null, Client.currentScreen === Client.screen].join(
					'/'
				) +
				' END'
		)
		Client.currentScreen = null
	}
	if (n === 75) console.info('CORE1201 closed ' + (Client.currentScreen == null) + ' END')
})
```

## What it does

Assigning an inventory screen to `Client.currentScreen` opened it. Assigning null closed it. With no screen open, the property returned null.
