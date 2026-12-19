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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-warning.js`

```javascript
// Include an exception in a warning.
ServerEvents.loaded(event => {
	const Logger = Java.loadClass('dev.latvian.mods.kubejs.util.ConsoleJS')
	const Kind = Java.loadClass('dev.latvian.mods.kubejs.util.LogType')
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	const custom = Java.createConsole('NotesProbe')
	custom.setCapturingErrors(true)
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
	console.info('CORE1201 problem ' + cause.error().toString() + ' END')
	console.info(
		'CORE1201 warn ' +
			[w.message, short.message, Logger.getCurrent(console) === console].join('/') +
			' END'
	)
})
```

## What it does

Calling `warn(message, cause)` on a custom console added the cause text after the message. The overload accepting a third argument for a stack trace pattern preserved the same cause text.
