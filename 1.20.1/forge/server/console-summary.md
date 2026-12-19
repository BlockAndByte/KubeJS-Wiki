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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-summary.js`

```javascript
// Build an error summary component.
ServerEvents.loaded(event => {
	const log = Java.createConsole('CheckLogging')
	log.setWriteToFile(false)
	log.setDebugEnabled(true)
	log.setCapturingErrors(true)
	log.group()
	// Build an error summary component.
	log.log('One', 'Two')
	const debug = log.debug('Logging test')
	// Build an error summary component.
	const formatted = log.debugf('Example %s', 'debug')
	log.warn('Warning sample')
	// Build an error summary component.
	log.warnf('Warning %s', 'formatted')
	log.groupEnd()
	const before = log.errorsComponent('/kubejs errors server')
	log.setMuted(true)
	const quiet = log.warn('Muted sample')
	const quietDebug = log.shouldPrintDebug()
	const muted = log.getMuted()
	log.setMuted(false)
	log.flush(true)
	console.info(
		'CORE1201 debug ' +
			[
				debug != null,
				formatted != null,
				log.getDebugEnabled(),
				log.getWriteToFile(),
				log.getScriptLine() > 0
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 warn ' +
			[
				before.string.includes('[0]'),
				before.style.clickEvent.value,
				quiet == null,
				muted,
				quietDebug,
				log.shouldPrintDebug()
			].join('/') +
			' END'
	)
})
```

## What it does

The component returned by `log.errorsComponent('/kubejs errors server')` reported zero errors for a logger containing only warnings. Its click action carried the supplied command.
