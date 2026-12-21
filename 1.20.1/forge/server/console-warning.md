---
title: "Include an exception in a warning"
topic_id: core.server.console-warning
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-warning.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/console-warning.js`

## Syntax

`custom.warn(message, cause)` attaches the supplied exception to the warning.

## Example

```javascript
// Include an exception in a warning.
ServerEvents.loaded(event => {
	// Load the console class.
	const Logger = Java.loadClass('dev.latvian.mods.kubejs.util.ConsoleJS')
	// Access log levels.
	const Kind = Java.loadClass('dev.latvian.mods.kubejs.util.LogType')
	// Load the sample exception type.
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	// Prepare an isolated logger.
	const custom = Java.createConsole('NotesProbe')
	custom.setCapturingErrors(true)
	// Create the warning cause.
	const cause = new Problem('test value')
	// Include an exception in a warning.
	const w = custom.warn('Missing', cause)
	// Include an exception in a warning.
	const short = custom.warn('Check', cause, /probe/)
	// Include an exception in a warning.
	Platform.breakpoint('Audit marker', 42, 'oak')
	// Include an exception in a warning.
	custom.writeToFile(Kind.INFO, 'Archive message')
	// Include an exception in a warning.
	custom.writeToFile(Kind.INFO, 0, 'Epoch message')
	custom.flush(true)
	console.info('problem ' + cause.error().toString())
	console.info(
		'warn ' +
			[w.message, short.message, Logger.getCurrent(console) === console].join('/')
	)
})
```

## What it does

Calling `warn(message, cause)` on a custom console added the cause text after the message. The overload accepting a third argument for a stack trace pattern preserved the same cause text.
