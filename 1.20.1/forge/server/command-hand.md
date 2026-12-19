---
title: "Inspect the main hand"
topic_id: core.server.command-hand
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.command-hand.example1
  - core.server.command-hand.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source. This can replace items in the inventory.

Save the following files before starting Minecraft. Restart after changing startup scripts.

The server listens for `start`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/command-hand.js`

```javascript
// Prepare the startup bindings for this example.
global.responses = []
// Pass the event filter and callback.
ForgeEvents.onEvent('net.minecraftforge.client.event.ClientChatReceivedEvent$System', e =>
	global.responses.push(String(e.message.string))
)
```

`kubejs/server_scripts/command-hand.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('start', event => {
	const p = event.player
	const inv = p.getInventory()

	inv.selected = 0
	// Inspect the main hand.
	inv.setItem(0, Item.of('minecraft:diamond_hoe'))
	// Inspect the main hand.
	inv.setItem(9, Item.of('minecraft:apple'))
	// Pass the hand and item stack.
	p.setItemInHand('off_hand', Item.of('minecraft:water_bucket'))
	const run = cmd => event.server.runCommandSilent('execute as @p run kjs ' + cmd)
	console.info(
		'CORE1201 command ' +
			['hand', 'offhand', 'inventory', 'hotbar'].map(run).join('/') +
			' END'
	)
	console.info(
		'CORE1201 placeholders ' +
			['input_recipes', 'output_recipes', 'check_recipe_conflicts'].map(run).join('/') +
			' END'
	)
})
```

## What it does

`/kjs hand` returned the diamond hoe item expression, its tags and its mod namespace in chat.
