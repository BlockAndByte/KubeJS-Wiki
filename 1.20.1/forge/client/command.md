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

`kubejs/client_scripts/command.js`

The example needs a loaded player on tick 30. It sends two test commands, `checkfirst` and `checksecond`, and opens and closes the inventory. Command delivery requires server handlers for those names.

## Syntax

`Client.runCommand(command)`

Supply a registered command name without a slash. Compare it with `Client.runCommandSilent(command)`.

## Example

```javascript
// Send a command from the client.
let n = 0
// Run the command checks and open the inventory before closing it.
ClientEvents.tick(event => {
	n++
	if (n === 30) {
		console.info(
			'screen ' +
				[
					Client.currentWorldName,
					Client.currentScreen == null,
					Platform.isClientEnvironment()
				].join('/')
		)
		console.info(
			'commands ' +
				[
					Client.runCommand('checkfirst'),
					Client.runCommandSilent('checksecond')
				].join('/')
		)
		var Screen = Java.loadClass(
			'net.minecraft.client.gui.screens.inventory.InventoryScreen'
		)
		Client.currentScreen = new Screen(Client.player)
	}
	if (n === 50) {
		console.info(
			'opened ' +
				[Client.currentScreen != null, Client.currentScreen === Client.screen].join(
					'/'
				)
		)
		Client.currentScreen = null
	}
	if (n === 75) console.info('closed ' + (Client.currentScreen == null))
})
```

## What it does

Both `Client.runCommand` and `Client.runCommandSilent` sent a command name without a leading slash. The server ran both commands. Each helper returned zero on the client, so use the server response to check what ran. In single-player, calling `runCommand` or `runCommandSilent` on the client player or level returned zero. The server received none of those commands. Calling the same methods on `Client` delivered all four commands.
