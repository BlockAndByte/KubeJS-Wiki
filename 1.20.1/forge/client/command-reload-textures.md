---
title: "Reload textures separately"
topic_id: core.client.command-reload-textures
kind: guide
folders:
  - startup_scripts
  - client_scripts
examples:
  - core.client.command-reload-textures.example1
  - core.client.command-reload-textures.example2
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/command-reload-textures.js`

Run one copy. The script requests client script, language and texture reloads in that order. Compare the execution counts in the phase log.

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`Client.player.connection.sendCommand(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'kjs reload client_scripts'` | Command to run. |

`/kjs reload textures`

Use this command in chat to reload textures. The script sends it without the leading slash using `Client.player.connection.sendCommand('kjs reload textures')`. It also sends two other reload commands to compare execution counts.

## Examples

```javascript
// Prepare the startup bindings for this example.
global.age = 0
global.loadPass = 0
```

`kubejs/client_scripts/command-reload-textures.js`

```javascript
// Reload textures separately.
global.loadPass = (global.loadPass || 0) + 1
// Run the three reloads on separate ticks.
ClientEvents.tick(event => {
	global.age = (global.age || 0) + 1
	var t = Number(global.age)
	if (t === 30 || t === 70 || t === 120 || t === 180) {
		console.info('phase ' + [t, Number(global.loadPass)].join('/'))
	}
	if (t === 35) Client.player.connection.sendCommand('kjs reload client_scripts')
	if (t === 78) Client.player.connection.sendCommand('kjs reload lang')
	if (t === 128) Client.player.connection.sendCommand('kjs reload textures')
})
```

## What it does

After `/kjs reload textures`, the integrated client reported completion. The client script execution count stayed at three. This verifies the reload path and script count only.
