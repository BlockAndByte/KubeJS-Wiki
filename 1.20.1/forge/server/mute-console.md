---
title: "Mute a custom logger"
topic_id: core.server.mute-console
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mute-console.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/mute-console.js`

## Syntax

`log.setMuted(flag)` controls the selected logger. Read `getMuted()` to check its current setting.

## Example

```javascript
// Mute a custom logger.
ServerEvents.loaded(event => {
	// Create the logging example console.
	const log = Java.createConsole('CheckLogging')
	log.setWriteToFile(false)
	log.setDebugEnabled(true)
	log.setCapturingErrors(true)
	log.group()
	// Mute a custom logger.
	log.log('One', 'Two')
	// Record the debug result.
	const debug = log.debug('Logging test')
	// Mute a custom logger.
	const formatted = log.debugf('Example %s', 'debug')
	log.warn('Warning sample')
	// Mute a custom logger.
	log.warnf('Warning %s', 'formatted')
	log.groupEnd()
	// Build the initial error summary.
	const before = log.errorsComponent('/kubejs errors server')
	log.setMuted(true)
	// Try a warning while muted.
	const quiet = log.warn('Muted sample')
	// Check debug visibility while muted.
	const quietDebug = log.shouldPrintDebug()
	// Read back the mute flag.
	const muted = log.getMuted()
	log.setMuted(false)
	log.flush(true)
	console.info(
		'debug ' +
			[
				debug != null,
				formatted != null,
				log.getDebugEnabled(),
				log.getWriteToFile(),
				log.getScriptLine() > 0
			].join('/')
	)
	console.info(
		'warn ' +
			[
				before.string.includes('[0]'),
				before.style.clickEvent.value,
				quiet == null,
				muted,
				quietDebug,
				log.shouldPrintDebug()
			].join('/')
	)
})
```

## What it does

Calling `log.setMuted(true)` suppressed the next sample warning. While muted, `log.shouldPrintDebug()` returned false even with debugging enabled. After unmuting it returned true.
