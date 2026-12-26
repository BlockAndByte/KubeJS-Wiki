---
title: Check for a command exception
topic_id: core.server.guide-commands-exception
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-exception.example
section: Server scripts
related:
  - core.server.add-a-player-command
  - core.server.add-a-public-command
  - core.server.guide-commands-errors
  - core.server.guide-commands-block
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

The example registers a public command. Read the command details inside the separate `ServerEvents.command` listener.

`event.exception` holds the command exception if present.

The example reads `event.exception` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Command name, listener for that command.
ServerEvents.command('garden_status', event => {
	console.info('Check for a command exception = ' + (event.exception == null))
})
```

## What it does

The exception is absent for this successful invocation. The log shows `true`.
