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

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('garden_status', event => {
	console.info(
		'Read the command sources player name = ' +
			event.parseResults.context.source.player.name.string
	)
})
```

## What it does

Logs the name of the player who ran the command. Run it as a player because this example reads the player object directly.
