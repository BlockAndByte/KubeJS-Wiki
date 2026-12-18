---
title: Read the command parser’s input
topic_id: core.server.guide-commands-parse
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-parse.example
section: Server scripts
related:
  - core.server.guide-commands-input
  - core.server.guide-commands-id
  - core.server.guide-commands-remaining
  - core.server.guide-commands-source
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
		'Read the command parsers input = ' + event.parseResults.reader.string
	)
})
```

## What it does

The parser’s reader contains the text `garden_status` without the leading slash.
