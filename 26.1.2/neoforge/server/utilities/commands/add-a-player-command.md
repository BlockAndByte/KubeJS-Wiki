---
title: Register a restricted player command with basicCommand
topic_id: core.server.add-a-player-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-a-player-command.example
section: Server scripts
related:
  - core.server.add-a-public-command
  - core.server.guide-commands-exception
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

On a dedicated server, this command requires gamemaster permission. Run `/reload` to rebuild the command list, then enter `/example_hoe` as a player. To allow ordinary players, use [basicPublicCommand](add-a-public-command.md).

## Syntax

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'example_hoe'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when `ServerEvents.basicCommand` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

## Example

```javascript
// Handle ServerEvents.basicCommand with the callback below.
// Name, command handler.
ServerEvents.basicCommand('example_hoe', event => {
	// Get player from this event.
	const player = event.player
	if (player == null) {
		// Respond using the values below.
		event.respond(Text.of('Run this command as a player.'))
		return
	}

	if (player.inventory.add(Item.of('minecraft:diamond_hoe'))) {
		// Respond using the values below.
		event.respond(Text.of('Added one diamond hoe.'))
	} else {
		// Respond using the values below.
		event.respond(Text.of('Make room in your inventory first.'))
	}
})
```

For bold gold text with italics turned off, replace `Text.of('Run this command as a player.')` with `Text.of('Run this command as a player.').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Gives the player one diamond hoe if there is room in their inventory. The console receives a message asking for a player.
