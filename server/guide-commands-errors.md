---
layout: wiki
title: "Check for parsing errors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
ServerEvents.command('garden_status', event => {
	console.info('Check for parsing errors = ' + event.getParseResults().getExceptions().isEmpty())
})
```

## What it does

The exception map was empty when the command parsed successfully.
