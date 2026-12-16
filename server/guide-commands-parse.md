---
layout: wiki
title: "Read the command parser’s input"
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
		'Read the command parsers input = ' + event.getParseResults().getReader().getString()
	)
})
```

## What it does

The parser’s reader contains the text `garden_status` without the leading slash.
