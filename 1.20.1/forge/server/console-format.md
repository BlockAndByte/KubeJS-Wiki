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

`kubejs/server_scripts/console-format.js`

## Syntax

`console.infof(format, first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `format` | `'%s %s'` | Template for the formatted message. |
| `first` | `'info'` | Values substituted into the format string in order. |
| `second` | `'oak'` | Values substituted into the format string in order. |

`console.infof(format, ...values)` substitutes the supplied values into the format string. Use `warnf` for a warning.

## Example

```javascript
// Format a console message.
ServerEvents.loaded(event => {
	// Save the current debug flag.
	const before = console.debugEnabled
	// Record the script line.
	const line = console.getScriptLine()
	// Format a console message.
	console.log('first', 'second')
	// Format a console message.
	console.infof('%s %s', 'info', 'oak')
	// Format a console message.
	console.warnf('%s %s', 'warn', 'birch')
	console.group()
	// Read an indented entry.
	const grouped = console.info('nested')
	console.groupEnd()
	// Compare normal indentation.
	const normal = console.info('normal')
	console.debugEnabled = false
	// Check the disabled debug result.
	const off = console.debug('not logged')
	console.debugEnabled = true
	// Format a console message.
	const on = console.debugf('value %s', 'spruce')
	console.debugEnabled = before
	console.info(
		'group ' +
			grouped.group.length() +
			'/' +
			normal.group.length() +
			'/' +
			line
	)
	console.info(
		'debug ' +
			(off == null) +
			'/' +
			on.message +
			'/' +
			(console.debugEnabled === before)
	)
})
```

## What it does

Both `console.infof` and `console.warnf` accepted a format string followed by values. Each `%s` took the next value in order. To print the number 2 with no decimal places, `debugf` accepted `%.0f`.

## Issues

> With the same JavaScript number, `%d` raised IllegalFormatConversionException because the value arrived as a Java Double.
