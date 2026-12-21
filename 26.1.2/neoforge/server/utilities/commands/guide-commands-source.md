---
title: Read the command source’s player name
topic_id: core.server.guide-commands-source
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-source.example
section: Server scripts
related:
  - core.server.guide-commands-parse
  - core.server.guide-commands-remaining
  - core.server.register-a-command-with-an-argument
  - core.server.guide-commands-reset
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

Run this example from player chat. A console command source has no player to read.

## Syntax

The example registers a public command. Read the command details inside the separate `ServerEvents.command` listener.

`event.parseResults.context.source.player.name.string` reads the command source's player name.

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
		'Read the command sources player name = ' +
			event.parseResults.context.source.player.name.string
	)
})
```

## What it does

Logs the name of the player who ran the command. Run it as a player because this example reads the player object directly.
