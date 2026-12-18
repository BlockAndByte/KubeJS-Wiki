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
