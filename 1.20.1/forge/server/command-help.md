---
title: "Find KubeJS help links"
topic_id: core.server.command-help
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-help.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-help.js`

```javascript
// Find KubeJS help links.
let ticks = 0
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)
	if (ticks === 35) cmd('help')
})
```

## What it does

`/kjs help` returned links labeled Wiki, Support and Changelog in chat.
