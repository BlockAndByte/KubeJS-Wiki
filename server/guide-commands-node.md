---
layout: wiki
title: "Count parsed command nodes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
ServerEvents.command('garden_status', event => {
	console.info(
		'Count parsed command nodes = ' + event.getParseResults().getContext().getNodes().size()
	)
})
```

## What it does

This single literal command produces one parsed node.
