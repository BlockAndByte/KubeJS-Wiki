---
title: "Export registry and mod data"
topic_id: core.server.command-export-registries
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-export-registries.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-export-registries.js`

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`ClientEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.tick` fires. |

`Client.player.connection.sendCommand(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'kjs export'` | Command to run. |

Runs on each client tick.

## Example

```javascript
// Export registry and mod data.
let ticks = 0
// Send the scheduled command from the connected client.
ClientEvents.tick(event => {
	if (++ticks === 30) Client.player.connection.sendCommand('kjs export')
})
```

## What it does

`/kjs export` reloaded server data and wrote files under `local/kubejs/export`. Check `mods.json` for loaded mods and `registries/item.json` for registered items.
