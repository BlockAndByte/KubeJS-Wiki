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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/mute-console.js`

```javascript
// Mute a custom logger.
ServerEvents.loaded(event => {
	const log = Java.createConsole('CheckLogging')
	log.setWriteToFile(false)
	log.setDebugEnabled(true)
	log.setCapturingErrors(true)
	log.group()
	// Mute a custom logger.
	log.log('One', 'Two')
	const debug = log.debug('Logging test')
	// Mute a custom logger.
	const formatted = log.debugf('Example %s', 'debug')
	log.warn('Warning sample')
	// Mute a custom logger.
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

Calling `log.setMuted(true)` suppressed the next sample warning. While muted, `log.shouldPrintDebug()` returned false even with debugging enabled. After unmuting it returned true.
