---
title: "List the main inventory"
topic_id: core.server.command-inventory
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.command-inventory.example1
  - core.server.command-inventory.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source. This can replace items in the inventory.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('start')` once from a client tick handler.

`kubejs/startup_scripts/command-inventory.js`

For a read-only check, type `/kjs inventory` in chat. The automated example replaces hotbar, inventory and offhand items and targets the nearest player.

## Syntax

`ForgeEvents.onEvent(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'net.minecraftforge.client.event.ClientChatReceivedEvent$System'` | Limits the callback to this target. |
| `callback` | `e => { … }` | Runs when `ForgeEvents.onEvent` fires. |

`global.responses.push(String(e.message.string))`

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'start'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

`p.getInventory()`

## Examples

```javascript
// Prepare the startup bindings for this example.
global.responses = []
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent('net.minecraftforge.client.event.ClientChatReceivedEvent$System', e =>
	global.responses.push(String(e.message.string))
)
```

`kubejs/server_scripts/command-inventory.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('start', event => {
	// Get the sender.
	const p = event.player
	// Prepare the inventory.
	const inv = p.getInventory()

	inv.selected = 0
	// List the main inventory.
	inv.setItem(0, Item.of('minecraft:diamond_hoe'))
	// List the main inventory.
	inv.setItem(9, Item.of('minecraft:apple'))
	// Select the hand and give it the specified stack.
	p.setItemInHand('off_hand', Item.of('minecraft:water_bucket'))
	// Run each command as the nearest player.
	const run = cmd => event.server.runCommandSilent('execute as @p run kjs ' + cmd)
	console.info(
		'command ' +
			['hand', 'offhand', 'inventory', 'hotbar'].map(run).join('/')
	)
	console.info(
		'placeholders ' +
			['input_recipes', 'output_recipes', 'check_recipe_conflicts'].map(run).join('/')
	)
})
```

## What it does

`/kjs inventory` listed the diamond hoe in the hotbar and the apple in the next row, skipping empty slots. The water bucket in the offhand was absent.
