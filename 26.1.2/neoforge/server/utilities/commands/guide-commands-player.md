---
title: Get the player running a public command
topic_id: core.server.guide-commands-player
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-player.example
section: Server scripts
related:
  - core.server.guide-collections-command-commands
  - core.server.guide-commands-level
  - core.server.observe-a-server-command
  - core.server.guide-collections-command-literal
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

Run this example from player chat. A console command source has no player to read.

## Syntax

`event.player.name.string` reads the player's name as text.

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Get the player running a public command = ' + event.player.name.string
	)
})
```

## What it does

Logs the invoking player’s name. Use the in-game chat to run this player-only example.
