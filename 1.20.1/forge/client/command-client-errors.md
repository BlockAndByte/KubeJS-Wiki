---
title: "Open the client diagnostics screen"
topic_id: core.client.command-client-errors
kind: guide
folders:
  - startup_scripts
  - client_scripts
examples:
  - core.client.command-client-errors.example1
  - core.client.command-client-errors.example2
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/command-client-errors.js`

```javascript
// Pass the event filter and callback.
ForgeEvents.onEvent('net.minecraftforge.client.event.ScreenEvent$Init$Post', e => {
	const Diagnostic = Java.loadClass('dev.latvian.mods.kubejs.client.KubeJSErrorScreen')
	if (e.screen instanceof Diagnostic) {
		console.info('CORE1201 diagnostics ' + (Client.screen === e.screen) + ' END')
		Client.tell(() => Client.setScreen(null))
	}
})
```

`kubejs/client_scripts/command-client-errors.js`

```javascript
// Open the client diagnostics screen.
let ticks = 0
ClientEvents.tick(event => {
	if (++ticks === 30) Client.player.connection.sendCommand('kjs errors client')
	if (
		ticks === 60 &&
		Client.screen instanceof
			Java.loadClass('dev.latvian.mods.kubejs.client.KubeJSErrorScreen')
	)
		Client.setScreen(null)
	if (ticks === 70)
		console.info(
			'CORE1201 closed ' +
				!(
					Client.screen instanceof
					Java.loadClass('dev.latvian.mods.kubejs.client.KubeJSErrorScreen')
				) +
				' END'
		)
})
```

## What it does

`/kjs errors client` opened the KubeJS error screen on the integrated client. This remained available in a clean run.
