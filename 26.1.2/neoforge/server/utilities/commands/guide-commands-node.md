---
title: Count parsed command nodes
topic_id: core.server.guide-commands-node
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-node.example
section: Server scripts
related:
  - core.server.guide-collections-command-single
  - core.server.guide-commands-entity
  - core.server.guide-commands-effects
  - core.server.guide-commands-lazy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

`event.parseResults.context.nodes.size()`

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

The example registers a public command. Read the command details inside the separate `ServerEvents.command` listener.

`event.parseResults.context.nodes.size()` counts the nodes matched by the parser.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Command name, listener for that command.
ServerEvents.command('garden_status', event => {
	console.info(
		'Count parsed command nodes = ' + event.parseResults.context.nodes.size()
	)
})
```

## What it does

This single literal command produces one parsed node.
