---
title: Read a command name and its input
topic_id: core.server.guide-commands-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-input.example
section: Server scripts
related:
  - core.server.observe-a-server-command
  - core.server.guide-collections-command-literal
  - core.server.guide-commands-id
  - core.server.guide-commands-parse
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

`event.commandName` gives the command name. Compare `event.input` for the full text.

The example reads `event.input` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Command name, listener for that command.
ServerEvents.command('garden_status', event => {
	console.info('Read a command name and its input (input) = ' + event.input)
})

// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Command name, listener for that command.
ServerEvents.command('garden_status', event => {
	console.info('Read a command name and its input (name) = ' + event.commandName)
})
```

## What it does

The command name and full input both read `garden_status` for this command without arguments.
