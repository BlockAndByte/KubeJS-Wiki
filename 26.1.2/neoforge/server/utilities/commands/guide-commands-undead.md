---
title: Check the command player’s undead flag
topic_id: core.server.guide-commands-undead
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-undead.example
section: Server scripts
related:
  - core.server.guide-commands-block
  - core.server.guide-commands-equipment
  - core.server.guide-collections-command-single
  - core.server.guide-commands-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

Run this example from player chat. A console command source has no player to read.

## Syntax

`event.player.undead` checks whether the player counts as undead.

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Check the command players undead flag = ' + event.player.undead)
})
```

## What it does

The tested player returned `false` from `isUndead()`.
