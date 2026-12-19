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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/command-reload-textures.js`

```javascript
// Prepare the startup bindings for this example.
global.age = 0
global.loadPass = 0
```

`kubejs/client_scripts/command-reload-textures.js`

```javascript
// Reload textures separately.
global.loadPass = (global.loadPass || 0) + 1
ClientEvents.tick(event => {
	global.age = (global.age || 0) + 1
	var t = Number(global.age)
	if (t === 30 || t === 70 || t === 120 || t === 180) {
		console.info('CORE1201 phase ' + [t, Number(global.loadPass)].join('/') + ' END')
	}
	if (t === 35) Client.player.connection.sendCommand('kjs reload client_scripts')
	if (t === 78) Client.player.connection.sendCommand('kjs reload lang')
	if (t === 128) Client.player.connection.sendCommand('kjs reload textures')
})
```

## What it does

After `/kjs reload textures`, the integrated client reported completion. The client script execution count stayed at three. This verifies the reload path and script count only.
