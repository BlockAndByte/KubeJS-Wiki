---
title: "Read the client player's script type"
topic_id: core.client.script-type
kind: guide
folders:
  - startup_scripts
  - client_scripts
examples:
  - core.client.script-type.example1
  - core.client.script-type.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/script-type.js`

The shared example requires a loaded player on tick 30 and sends `listtest` before reading the script type.

## Syntax

`Client.player.getScriptType()`

Check the last field in `side`. The first two fields check method availability on the level.

## Examples

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		// Read the received message.
		const msg = event.message.string
		if (msg.startsWith('Group ') || msg.startsWith('Local '))
			console.info('system ' + msg + '/' + event.isOverlay())
	}
)
```

`kubejs/client_scripts/script-type.js`

```javascript
// Read the client player's script type.
let ticks = 0
// Send a packet and check the script type on the client.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) Client.player.sendData('listtest')
	if (ticks === 55) {
		Client.tell('Local message')
		Client.setStatusMessage('Local overlay')
		console.info(
			'side ' +
				[
					typeof Client.level.getScriptType,
					typeof Client.level.kjs$getScriptType,
					String(Client.player.getScriptType()).toLowerCase()
				].join('/')
		)
	}
})
```

## What it does

Calling `Client.player.getScriptType()` returned the client type. The client level did not expose that getter. On the Minecraft client, `Client.name` was a function. Both `Client.getName().string` and `Client.displayName.string` returned the same name.
