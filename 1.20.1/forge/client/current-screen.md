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

`kubejs/client_scripts/current-screen.js`

The example needs a loaded player on tick 30. It sends two test commands, `checkfirst` and `checksecond`, and opens and closes the inventory. Command delivery requires server handlers for those names.

## Syntax

`Client.currentScreen = new Screen(Client.player)`

Assign the inventory screen to open it. Assign `null` to close it.

## Example

```javascript
// Open and close the inventory screen.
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

Assigning an inventory screen to `Client.currentScreen` opened it. Assigning null closed it. With no screen open, the property returned null.
