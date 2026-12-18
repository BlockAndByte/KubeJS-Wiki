---
title: Read the command parser’s position
topic_id: core.server.guide-commands-remaining
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-remaining.example
section: Server scripts
related:
  - core.server.guide-commands-id
  - core.server.guide-commands-parse
  - core.server.guide-commands-source
  - core.server.register-a-command-with-an-argument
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
		'Read the command parsers position (remaining) = ' +
			event.parseResults.reader.remainingLength
	)
})

// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('garden_status', event => {
	console.info(
		'Read the command parsers position (cursor) = ' +
			event.parseResults.reader.cursor
	)
})
```

## What it does

The reader has consumed all 13 characters in `garden_status`. It reports zero remaining characters and a cursor position of 13.
