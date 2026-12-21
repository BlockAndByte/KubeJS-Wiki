---
title: "Build an error summary component"
topic_id: core.server.console-summary
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-summary.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/console-summary.js`

## Syntax

`log.errorsComponent(command)` builds the error summary with the supplied command as its click action.

## Example

```javascript
// Build an error summary component.
ServerEvents.loaded(event => {
	// Create the logging example console.
	const log = Java.createConsole('CheckLogging')
	log.setWriteToFile(false)
	log.setDebugEnabled(true)
	log.setCapturingErrors(true)
	log.group()
	// Build an error summary component.
	log.log('One', 'Two')
	// Record the debug result.
	const debug = log.debug('Logging test')
	// Build an error summary component.
	const formatted = log.debugf('Example %s', 'debug')
	log.warn('Warning sample')
	// Build an error summary component.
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

The component returned by `log.errorsComponent('/kubejs errors server')` reported zero errors for a logger containing only warnings. Its click action carried the supplied command.
