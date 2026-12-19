---
title: "Check the typings command"
topic_id: core.server.command-generate-typings
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-generate-typings.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-generate-typings.js`

```javascript
// Check the typings command.
let ticks = 0
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)
	if (ticks === 30) cmd('generate_typings')
})
```

## What it does

The integrated server accepted `/kjs generate_typings`.

## Issues

The command replied `WIP!`. The client implementation of this command only sends that message.
