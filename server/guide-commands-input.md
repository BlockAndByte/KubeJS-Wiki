---
layout: wiki
title: "Read a command name and its input"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
ServerEvents.command('garden_status', event => {
	console.info('Read a command name and its input (input) = ' + event.getInput())
})

// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
ServerEvents.command('garden_status', event => {
	console.info('Read a command name and its input (name) = ' + event.getCommandName())
})
```

## What it does

The command name and full input both read `garden_status` for this command without arguments.
