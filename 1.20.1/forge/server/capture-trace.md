---
title: "Capture a console stack trace"
topic_id: core.server.capture-trace
kind: guide
folders:
  - server_scripts
examples:
  - core.server.capture-trace.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/capture-trace.js`

```javascript
// Capture a console stack trace.
ServerEvents.loaded(event => {
	const log = Java.createConsole('TraceAudit')
	log.setWriteToFile(false)
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	const line = log.info('sample')
	// Capture a console stack trace.
	log.handleError(line, new Problem('reason'), null, false)
	const trace = line.stackTrace.size()
	const reason = String(line.stackTrace).includes('reason')
	log.resetFile()
	console.info(
		'CORE1201 trace ' +
			[
				trace > 0,
				reason,
				line.message,
				log.errorsComponent('/help').string.includes('[0]')
			].join('/') +
			' END'
	)
})
```

## What it does

`log.handleError(line, error, null, false)` filled `line.stackTrace` with the exception reason while leaving the original message intact. The final `false` suppressed printing the trace. Use a line returned by `log.info()` on an unmuted console.
