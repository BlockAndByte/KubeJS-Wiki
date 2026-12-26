---
title: Read a public command’s ID
topic_id: core.server.guide-commands-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-id.example
section: Server scripts
related:
  - core.server.guide-collections-command-literal
  - core.server.guide-commands-input
  - core.server.guide-commands-parse
  - core.server.guide-commands-remaining
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`event.id` gives the public command identifier.

The example reads `event.id` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Read a public commands ID = ' + event.id)
})
```

## What it does

Reads the registered identifier `garden_status` inside its callback.
