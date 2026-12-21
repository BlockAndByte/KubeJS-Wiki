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

`kubejs/server_scripts/capture-trace.js`

## Syntax

`log.handleError(line, error, null, false)` attaches the sample exception to an existing log entry. The script inspects its stack trace.

## Example

```javascript
// Capture a console stack trace.
ServerEvents.loaded(event => {
	// Create a dedicated console.
	const log = Java.createConsole('TraceAudit')
	log.setWriteToFile(false)
	// Load the exception class.
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	// Log a sample line.
	const line = log.info('sample')
	// Capture a console stack trace.
	log.handleError(line, new Problem('reason'), null, false)
	// Count captured trace entries.
	const trace = line.stackTrace.size()
	// Check for the exception reason.
	const reason = String(line.stackTrace).includes('reason')
	log.resetFile()
	console.info(
		'trace ' +
			[
				trace > 0,
				reason,
				line.message,
				log.errorsComponent('/help').string.includes('[0]')
			].join('/')
	)
})
```

## What it does

`log.handleError(line, error, null, false)` filled `line.stackTrace` with the exception reason while leaving the original message intact. The final `false` suppressed printing the trace. Use a line returned by `log.info()` on an unmuted console.
