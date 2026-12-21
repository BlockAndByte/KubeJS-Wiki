---
title: Read the command parser’s position
topic_id: core.server.guide-commands-remaining
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-remaining.example
section: Server scripts
related:
  - core.server.guide-commands-id
  - core.server.guide-commands-parse
  - core.server.guide-commands-source
  - core.server.register-a-command-with-an-argument
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

The example registers a public command. Read the command details inside the separate `ServerEvents.command` listener.

`event.parseResults.reader.cursor` is the current position. Compare `event.parseResults.reader.remainingLength` for characters left.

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
	console.info(
		'Read the command parsers position (remaining) = ' +
			event.parseResults.reader.remainingLength
	)
})

// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Command name, listener for that command.
ServerEvents.command('garden_status', event => {
	console.info(
		'Read the command parsers position (cursor) = ' +
			event.parseResults.reader.cursor
	)
})
```

## What it does

The reader has consumed all 13 characters in `garden_status`. It reports zero remaining characters and a cursor position of 13.
