---
title: "Read a whole number in a command"
topic_id: core.server.double-number
kind: guide
folders:
  - server_scripts
examples:
  - core.server.double-number.example1
---

Save this in `kubejs/server_scripts/double-number.js`. Restart Minecraft and open a world.

## Syntax

`commands.argument(name, integer.create(event))`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'number'` | The label used to read the value later with `integer.getResult`. |
| `event` | `event` | The command registry event that supplies the parser context. |

## Example

```javascript
// Register /double when the server builds its command list.
ServerEvents.commandRegistry(event => {
	// Use the command builder to create the literal and its argument.
	const commands = event.commands
	// Read a whole number from the command.
	const integer = event.arguments.INTEGER
	// Name the argument number and use the integer parser.
	const number = commands.argument('number', integer.create(event))
	number.executes(context => {
		// Read number from this command's execution context.
		const value = integer.getResult(context, 'number')
		// Show the doubled value to the caller and skip the operator broadcast.
		context.source.sendSuccess(() => Text.of(String(value * 2)), false)
		return value * 2
	})
	// Attach the argument to /double.
	event.register(commands.literal('double').then(number))
})
```

## What it does

Run `/double 4` to get `8`. A negative input such as `/double -3` gives `-6`. Text such as `/double test` fails to parse. See [command argument types](command-arguments.html) for other inputs.
