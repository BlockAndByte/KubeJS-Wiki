---
title: "Write a console line to a log file"
topic_id: core.server.console-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-write.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-write.js`

```javascript
// Write a console line to a log file.
ServerEvents.loaded(event => {
	const Logger = Java.loadClass('dev.latvian.mods.kubejs.util.ConsoleJS')
	const Kind = Java.loadClass('dev.latvian.mods.kubejs.util.LogType')
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	const custom = Java.createConsole('NotesProbe')
	custom.setCapturingErrors(true)
	const cause = new Problem('test value')
	// Write a console line to a log file.
	const w = custom.warn('Missing', cause)
	// Write a console line to a log file.
	const short = custom.warn('Check', cause, /probe/)
	// Write a console line to a log file.
	Platform.breakpoint('Audit marker', 42, 'oak')
	// Write a console line to a log file.
	custom.writeToFile(Kind.INFO, 'Archive message')
	// Write a console line to a log file.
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

The two-argument `writeToFile()` accepted a LogType and message. The three-argument form accepted a LogType, timestamp in milliseconds and message. Both INFO lines appeared in the server log after `flush(true)`.
