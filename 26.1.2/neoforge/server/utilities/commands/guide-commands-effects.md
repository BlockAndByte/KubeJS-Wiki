---
title: Count the command player’s active effects
topic_id: core.server.guide-commands-effects
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-effects.example
section: Server scripts
related:
  - core.server.guide-commands-entity
  - core.server.guide-commands-node
  - core.server.guide-commands-lazy
  - core.server.guide-collections-command-arguments
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

Run this example from player chat. A console command source has no player to read.

## Syntax

`event.player.potionEffects.active.size()`

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`event.player.potionEffects.active.size()` counts active effects on the sender.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Count the command players active effects = ' +
			event.player.potionEffects.active.size()
	)
})
```

## What it does

Prints the current number of active effects. A player without effects returned zero.
