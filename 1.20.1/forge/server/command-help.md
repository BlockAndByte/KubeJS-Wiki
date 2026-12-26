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
// Find KubeJS help links.
let ticks = 0
// Send the scheduled command from the connected client.
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)
	if (ticks === 35) cmd('help')
})
```

## What it does

`/kjs help` returned links labeled Wiki, Support and Changelog in chat.
