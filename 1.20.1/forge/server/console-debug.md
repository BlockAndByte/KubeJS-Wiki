---
title: "Control debug output"
topic_id: core.server.console-debug
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-debug.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-debug.js`

```javascript
// Control debug output.
ServerEvents.loaded(event => {
	const before = console.debugEnabled
	const line = console.getScriptLine()
	// Control debug output.
	console.log('CORE1201 first END', 'CORE1201 second END')
	// Control debug output.
	console.infof('CORE1201 %s %s END', 'info', 'oak')
	// Control debug output.
	console.warnf('CORE1201 %s %s END', 'warn', 'birch')
	console.group()
	const grouped = console.info('nested')
	console.groupEnd()
	const normal = console.info('normal')
	console.debugEnabled = false
	const off = console.debug('not logged')
	console.debugEnabled = true
	// Control debug output.
	const on = console.debugf('value %s', 'spruce')
	console.debugEnabled = before
	console.info(
		'CORE1201 group ' +
			grouped.group.length() +
			'/' +
			normal.group.length() +
			'/' +
			line +
			' END'
	)
	console.info(
		'CORE1201 debug ' +
			(off == null) +
			'/' +
			on.message +
			'/' +
			(console.debugEnabled === before) +
			' END'
	)
})
```

## What it does

When `console.debugEnabled` was false, `console.debug` returned null. After enabling it, `console.debugf` returned a formatted log entry. Save the previous setting and restore it when finished. Calling `Platform.breakpoint()` with two strings wrote both to the log, separated by a comma and a space.
