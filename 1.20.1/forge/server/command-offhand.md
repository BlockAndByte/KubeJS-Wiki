---
title: "Inspect the offhand"
topic_id: core.server.command-offhand
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.command-offhand.example1
  - core.server.command-offhand.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source. This can replace items in the inventory.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('start')` once from a client tick handler.

`kubejs/startup_scripts/command-offhand.js`

```javascript
// Prepare the startup bindings for this example.
global.responses = []
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent('net.minecraftforge.client.event.ClientChatReceivedEvent$System', e =>
	global.responses.push(String(e.message.string))
)
```

`kubejs/server_scripts/command-offhand.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('start', event => {
	const p = event.player
	const inv = p.getInventory()

	inv.selected = 0
	// Inspect the offhand.
	inv.setItem(0, Item.of('minecraft:diamond_hoe'))
	// Inspect the offhand.
	inv.setItem(9, Item.of('minecraft:apple'))
	// Select the hand and give it the specified stack.
	p.setItemInHand('off_hand', Item.of('minecraft:water_bucket'))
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

`/kjs offhand` reported the water bucket and identified its fluid as `minecraft:water`.
