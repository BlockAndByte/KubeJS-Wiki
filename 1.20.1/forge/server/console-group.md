---
title: "Group log messages"
topic_id: core.server.console-group
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-group.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-group.js`

```javascript
// Group log messages.
ServerEvents.loaded(event => {
	const before = console.debugEnabled
	const line = console.getScriptLine()
	// Group log messages.
	console.log('CORE1201 first END', 'CORE1201 second END')
	// Group log messages.
	console.infof('CORE1201 %s %s END', 'info', 'oak')
	// Group log messages.
	console.warnf('CORE1201 %s %s END', 'warn', 'birch')
	console.group()
	const grouped = console.info('nested')
	console.groupEnd()
	const normal = console.info('normal')
	console.debugEnabled = false
	const off = console.debug('not logged')
	console.debugEnabled = true
	// Group log messages.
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

Calling `console.group()` added two spaces of indentation to the next entry. Calling `console.groupEnd()` returned the following entry to zero indentation.
