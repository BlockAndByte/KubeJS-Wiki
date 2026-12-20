---
title: "Send a command from the client"
topic_id: core.client.command
kind: guide
folders:
  - client_scripts
examples:
  - core.client.command.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/command.js`

```javascript
// Send a command from the client.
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

Both `Client.runCommand` and `Client.runCommandSilent` sent a command name without a leading slash. The server ran both commands. Each helper returned zero on the client, so use the server response to check what ran. In single-player, calling `runCommand` or `runCommandSilent` on the client player or level returned zero. The server received none of those commands. Calling the same methods on `Client` delivered all four commands.
