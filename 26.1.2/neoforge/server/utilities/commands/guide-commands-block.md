---
title: Check for the command’s block location
topic_id: core.server.guide-commands-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-block.example
section: Server scripts
related:
  - core.server.guide-commands-exception
  - core.server.guide-commands-errors
  - core.server.guide-commands-equipment
  - core.server.guide-commands-undead
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`event.block` refers to the block at the command location.

The example reads `event.block` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Check for the commands block location = ' + (event.block != null))
})
```

## What it does

The player invocation returned a block reference at the command location.
