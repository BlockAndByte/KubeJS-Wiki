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

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('garden_status', event => {
	console.info('Check for a command exception = ' + (event.exception == null))
})
```

## What it does

The exception is absent for this successful invocation. The log shows `true`.
