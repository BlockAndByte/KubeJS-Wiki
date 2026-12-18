---
title: Get the command’s level
topic_id: core.server.guide-commands-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-level.example
section: Server scripts
related:
  - core.server.guide-collections-command-suggest
  - core.server.guide-collections-command-commands
  - core.server.guide-commands-player
  - core.server.observe-a-server-command
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Get the commands level = ' + (event.level == event.player.level))
})
```

## What it does

The event’s level matches the invoking player’s `level` property.
