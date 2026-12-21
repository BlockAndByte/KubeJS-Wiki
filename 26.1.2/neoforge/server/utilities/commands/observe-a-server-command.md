---
title: Observe a server command
topic_id: core.server.observe-a-server-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.observe-a-server-command.example
section: Server scripts
related:
  - core.server.guide-commands-level
  - core.server.guide-commands-player
  - core.server.guide-collections-command-literal
  - core.server.guide-commands-input
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.command(name, callback)` observes a command. Register the command separately before using it.

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'audit_public_hoe'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`player.inventory.add(Item.of('minecraft:diamond_hoe'))`

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('audit_public_hoe', event => {
	// Get player from this event.
	const player = event.player
	if (player != null) player.inventory.add(Item.of('minecraft:diamond_hoe'))
})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('audit_public_hoe', event => {
	// Server using the values below.
	// Key, value.
	event.server.persistentData.putString('audit_command_input', event.input)
})
```

## What it does

Records the input when /audit_public_hoe runs. The example registers the command and its listener together.

This example includes the public command. Use it on its own or add just the listener if you already installed the public command example.
