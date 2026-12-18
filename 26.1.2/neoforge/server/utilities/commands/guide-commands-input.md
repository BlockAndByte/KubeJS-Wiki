---
title: Read a command name and its input
topic_id: core.server.guide-commands-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-input.example
section: Server scripts
related:
  - core.server.observe-a-server-command
  - core.server.guide-collections-command-literal
  - core.server.guide-commands-id
  - core.server.guide-commands-parse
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
	console.info('Read a command name and its input (input) = ' + event.input)
})

// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('garden_status', event => {
	console.info('Read a command name and its input (name) = ' + event.commandName)
})
```

## What it does

The command name and full input both read `garden_status` for this command without arguments.
