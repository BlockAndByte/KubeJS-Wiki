---
title: "Write a local chat line"
topic_id: core.client.local-chat
kind: guide
folders:
  - startup_scripts
  - client_scripts
examples:
  - core.client.local-chat.example1
  - core.client.local-chat.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/local-chat.js`

The Forge listener goes in startup scripts. The client script also sends a `listtest` packet on tick 30 and requires a loaded player.

## Syntax

`Client.tell(message)`

Pass the local message text. Check the overlay flag on the received system message.

## Examples

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		// Read the system message text.
		const msg = event.message.string
		if (msg.startsWith('Group ') || msg.startsWith('Local '))
			console.info('system ' + msg + '/' + event.isOverlay())
	}
)
```

`kubejs/client_scripts/local-chat.js`

```javascript
// Write a local chat line.
let ticks = 0
// Send both local messages on tick 55.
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

The client logged Local message in its chat after `Client.tell('Local message')`. The local player and level accepted tell, and the player accepted setStatusMessage. This check covers calling these methods without errors. It does not establish what appeared on screen.
