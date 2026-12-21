---
title: Register a command with an argument
topic_id: core.server.register-a-command-with-an-argument
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-a-command-with-an-argument.example
section: Server scripts
related:
  - core.server.guide-commands-remaining
  - core.server.guide-commands-source
  - core.server.guide-commands-reset
  - core.server.player-cmd
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`commands.argument(name, type)` adds a named argument. `$IntegerArgument.integer(1, 64)` sets inclusive bounds. Read the same name with `$IntegerArgument.getInteger(ctx, name)`.

`ServerEvents.commandRegistry(callback)`

Runs when `ServerEvents.commandRegistry` fires.

The example reads `event.commands` from the callback parameter.

## Example

```javascript
// Load the IntegerArgumentType Java class.
const $IntegerArgument = Java.loadClass('com.mojang.brigadier.arguments.IntegerArgumentType')
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	// Get commands from this event.
	const commands = event.commands
	// Register using the values below.
	event.register(
		commands.literal('audit_count').then(
			// commands.argument: name, argument type. integer: minimum, maximum.
			commands.argument('count', $IntegerArgument.integer(1, 64)).executes(ctx => {
				// Key, value.
				ctx.source.server.persistentData.putInt(
					'audit_command_count',
					// Context, argument name.
					$IntegerArgument.getInteger(ctx, 'count')
				)
				return 1
			})
		)
	)
})
```

## What it does

Run `/audit_count` with a whole number from 1 to 64. The command stores 4 when you enter it. The parser rejects 65 before the command runs.
