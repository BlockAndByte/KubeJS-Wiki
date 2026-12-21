---
title: "Check for script errors"
topic_id: core.server.command-errors
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-errors.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-errors.js`

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`ClientEvents.tick(callback)`

Runs on each client tick.

`Client.player.connection.sendCommand('kjs ' + s)`

## Example

```javascript
// Check for script errors.
let ticks = 0
// Send the scheduled command from the connected client.
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)

	if (ticks === 83) cmd('errors startup')
	if (ticks === 95) cmd('errors server')
})
```

## What it does

`/kjs errors startup` and `/kjs errors server` each returned a clean report when there were no errors or warnings.
