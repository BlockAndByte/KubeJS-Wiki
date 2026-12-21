---
title: Check for parsing errors
topic_id: core.server.guide-commands-errors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-errors.example
section: Server scripts
related:
  - core.server.add-a-public-command
  - core.server.guide-commands-exception
  - core.server.guide-commands-block
  - core.server.guide-commands-equipment
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

The example registers a public command. Read the command details inside the separate `ServerEvents.command` listener.

`event.parseResults.exceptions.empty` tests whether the parser recorded any exceptions.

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
	console.info('Check for parsing errors = ' + event.parseResults.exceptions.empty)
})
```

## What it does

The exception map was empty when the command parsed successfully.
