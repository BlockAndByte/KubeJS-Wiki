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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/local-overlay.js`

```javascript
// Pass the event filter and callback.
ForgeEvents.onEvent(
	'net.minecraftforge.client.event.ClientChatReceivedEvent$System',
	event => {
		const msg = event.message.string
		if (msg.startsWith('Group ') || msg.startsWith('Local '))
			console.info('CORE1201 system ' + msg + '/' + event.isOverlay() + ' END')
	}
)
```

`kubejs/client_scripts/local-overlay.js`

```javascript
// Send a local overlay message.
let ticks = 0
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) Client.player.sendData('listtest')
	if (ticks === 55) {
		Client.tell('Local message')
		Client.setStatusMessage('Local overlay')
		console.info(
			'CORE1201 side ' +
				[
					typeof Client.level.getScriptType,
					typeof Client.level.kjs$getScriptType,
					String(Client.player.getScriptType()).toLowerCase()
				].join('/') +
				' END'
		)
	}
})
```

## What it does

The client received Local overlay with the overlay flag set after `Client.setStatusMessage('Local overlay')`.
