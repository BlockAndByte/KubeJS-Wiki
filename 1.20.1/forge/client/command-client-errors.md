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

`kubejs/startup_scripts/command-client-errors.js`

The automated check closes the diagnostics screen. Use `/kjs errors client` without the test scripts to read the messages yourself.

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`ForgeEvents.onEvent(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'net.minecraftforge.client.event.ScreenEvent$Init$Post'` | Limits the callback to this target. |
| `callback` | `e => { … }` | Runs when `ForgeEvents.onEvent` fires. |

`Client.setScreen(null)`

`ClientEvents.tick(callback)`

Runs on each client tick.

`Client.setScreen(null)`

## Examples

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent('net.minecraftforge.client.event.ScreenEvent$Init$Post', e => {
	// Load the KubeJS diagnostics screen class.
	const Diagnostic = Java.loadClass('dev.latvian.mods.kubejs.client.KubeJSErrorScreen')
	if (e.screen instanceof Diagnostic) {
		console.info('diagnostics ' + (Client.screen === e.screen))
		Client.tell(() => Client.setScreen(null))
	}
})
```

`kubejs/client_scripts/command-client-errors.js`

```javascript
// Open the client diagnostics screen.
let ticks = 0
// Request the error screen and verify it closes.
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
			'closed ' +
				!(
					Client.screen instanceof
					Java.loadClass('dev.latvian.mods.kubejs.client.KubeJSErrorScreen')
				)
		)
})
```

## What it does

`/kjs errors client` opened the KubeJS error screen on the integrated client. This remained available in a clean run.
