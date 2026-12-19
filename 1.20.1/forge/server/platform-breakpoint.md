---
title: "Log several values together"
topic_id: core.server.platform-breakpoint
kind: guide
folders:
  - server_scripts
examples:
  - core.server.platform-breakpoint.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/platform-breakpoint.js`

```javascript
// Log several values together.
ServerEvents.loaded(event => {
	const Logger = Java.loadClass('dev.latvian.mods.kubejs.util.ConsoleJS')
	const Kind = Java.loadClass('dev.latvian.mods.kubejs.util.LogType')
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	const custom = Java.createConsole('NotesProbe')
	custom.setCapturingErrors(true)
	const cause = new Problem('test value')
	// Log several values together.
	const w = custom.warn('Missing', cause)
	// Log several values together.
	const short = custom.warn('Check', cause, /probe/)
	// Log several values together.
	Platform.breakpoint('Audit marker', 42, 'oak')
	// Log several values together.
	custom.writeToFile(Kind.INFO, 'Archive message')
	// Log several values together.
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

`Platform.breakpoint('Audit marker', 42, 'oak')` wrote Audit marker, 42.0, oak to the KubeJS log. Execution continued after the call.
