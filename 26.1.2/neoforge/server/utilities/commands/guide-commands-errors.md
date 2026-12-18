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

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('garden_status', event => {
	console.info('Check for parsing errors = ' + event.parseResults.exceptions.empty)
})
```

## What it does

The exception map was empty when the command parsed successfully.
