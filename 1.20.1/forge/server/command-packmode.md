---
title: "Read or change the pack mode"
topic_id: core.server.command-packmode
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-packmode.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-packmode.js`

This changes the saved pack mode to `orchard`. Record the previous value before testing.

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`ClientEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.tick` fires. |

`Client.player.connection.sendCommand(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'kjs ' + s` | Command to run. |

Runs on each client tick.

## Example

```javascript
// Read or change the pack mode.
let ticks = 0
// Send the scheduled command from the connected client.
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)

	if (ticks === 45) cmd('packmode orchard')
	if (ticks === 60) cmd('reload config')
	if (ticks === 80) cmd('packmode')
})
```

## What it does

`/kjs packmode orchard` set the pack mode to orchard in the test instance. The value appeared in `kubejs/config/common.properties`. After `/kjs reload config`, `/kjs packmode` reported orchard.
