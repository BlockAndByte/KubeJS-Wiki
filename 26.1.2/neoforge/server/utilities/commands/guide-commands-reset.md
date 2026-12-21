---
title: Restore a command’s parse results
topic_id: core.server.guide-commands-reset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-reset.example
section: Server scripts
related:
  - core.server.guide-commands-source
  - core.server.register-a-command-with-an-argument
  - core.server.player-cmd
  - core.server.player-cmd-silent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

The example registers a public command. Read the command details inside the separate `ServerEvents.command` listener.

`event.parseResults` can be assigned the saved parse result. This example restores the same object without reparsing.

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

The example reads `event.parseResults` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Command name, listener for that command.
ServerEvents.command('garden_status', event => {
	// Get original from this event.
	const original = event.parseResults
	// Set parse results using the values below.
	event.parseResults = original
	console.info('Restore a commands parse results = ' + (event.parseResults == original))
})
```

## What it does

Sets the original parse result back on the event. The identity comparison confirms that the same object is returned.
