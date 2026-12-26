---
title: Register a public command with basicPublicCommand
topic_id: core.server.add-a-public-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-a-public-command.example
section: Server scripts
related:
  - core.server.add-a-player-command
  - core.server.guide-commands-exception
  - core.server.guide-commands-errors
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Choose `basicPublicCommand` when ordinary players should be able to run the command. For a permission check on a dedicated server, use [basicCommand](add-a-player-command.md).

## Syntax

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'audit_public_hoe'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('audit_public_hoe', event => {
	// Get player from this event.
	const player = event.player
	if (player != null) player.inventory.add(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

A player with ordinary permissions can run /audit_public_hoe to receive a diamond hoe. The command only grants an item when the invoker is a player.
