---
title: "Send a local overlay message"
topic_id: core.client.local-overlay
kind: guide
folders:
  - startup_scripts
  - client_scripts
examples:
  - core.client.local-overlay.example1
  - core.client.local-overlay.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/local-overlay.js`

The Forge listener goes in startup scripts. The client script also sends a `listtest` packet on tick 30 and requires a loaded player.

## Syntax

`Client.setStatusMessage(message)`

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

`kubejs/client_scripts/local-overlay.js`

```javascript
// Send a local overlay message.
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

The client received Local overlay with the overlay flag set after `Client.setStatusMessage('Local overlay')`.
