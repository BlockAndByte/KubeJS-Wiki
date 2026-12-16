---
layout: wiki
title: "Check for the command’s block location"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Check for the commands block location = ' + (event.getBlock() != null))
})
```

## What it does

The player invocation returned a block reference at the command location.
