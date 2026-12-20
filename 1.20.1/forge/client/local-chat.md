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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/local-chat.js`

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

`kubejs/client_scripts/local-chat.js`

```javascript
// Write a local chat line.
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

The client logged Local message in its chat after `Client.tell('Local message')`. The local player and level accepted tell, and the player accepted setStatusMessage. This check covers calling these methods without errors. It does not establish what appeared on screen.
