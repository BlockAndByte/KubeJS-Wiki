---
title: "Format a console message"
topic_id: core.server.console-format
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-format.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-format.js`

```javascript
// Format a console message.
ServerEvents.loaded(event => {
	const before = console.debugEnabled
	const line = console.getScriptLine()
	// Format a console message.
	console.log('CORE1201 first END', 'CORE1201 second END')
	// Format a console message.
	console.infof('CORE1201 %s %s END', 'info', 'oak')
	// Format a console message.
	console.warnf('CORE1201 %s %s END', 'warn', 'birch')
	console.group()
	const grouped = console.info('nested')
	console.groupEnd()
	const normal = console.info('normal')
	console.debugEnabled = false
	const off = console.debug('not logged')
	console.debugEnabled = true
	// Format a console message.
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

Both `console.infof` and `console.warnf` accepted a format string followed by values. Each `%s` took the next value in order. To print the number 2 with no decimal places, `debugf` accepted `%.0f`.

## Issues

With the same JavaScript number, `%d` raised IllegalFormatConversionException because the value arrived as a Java Double.
